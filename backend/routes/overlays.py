from flask import request, jsonify
from flask_restx import Namespace, Resource, fields
from bson import ObjectId
from bson.errors import InvalidId
import json

def create_overlay_api(mongo):
    overlay_api = Namespace('overlays', description='Overlay management operations')

    # Define the overlay model for Swagger documentation
    overlay_model = overlay_api.model('Overlay', {
        'name': fields.String(required=True, description='Overlay name'),
        'type': fields.String(required=True, description='Overlay type (text, logo)', enum=['text', 'logo']),
        'content': fields.String(required=True, description='Text content or image URL'),
        'position': fields.Raw(required=True, description='Position object with x, y coordinates'),
        'size': fields.Raw(required=True, description='Size object with width, height'),
        'style': fields.Raw(description='Style properties (color, font, opacity, etc.)')
    })

    class JSONEncoder(json.JSONEncoder):
        def default(self, obj):
            if isinstance(obj, ObjectId):
                return str(obj)
            return super(JSONEncoder, self).default(obj)

    @overlay_api.route('/')
    class OverlayList(Resource):
        @overlay_api.doc('list_overlays')
        def get(self):
            """Retrieve all overlay settings"""
            try:
                overlays = list(mongo.db.overlays.find())
                return json.loads(json.dumps(overlays, cls=JSONEncoder)), 200
            except Exception as e:
                return {'error': str(e)}, 500

        @overlay_api.doc('create_overlay')
        @overlay_api.expect(overlay_model)
        def post(self):
            """Create a new overlay setting"""
            try:
                data = request.get_json()
                
                # Validate required fields
                required_fields = ['name', 'type', 'content', 'position', 'size']
                for field in required_fields:
                    if field not in data:
                        return {'error': f'Missing required field: {field}'}, 400
                
                # Validate position and size
                if not isinstance(data['position'], dict) or 'x' not in data['position'] or 'y' not in data['position']:
                    return {'error': 'Position must contain x and y coordinates'}, 400
                
                if not isinstance(data['size'], dict) or 'width' not in data['size'] or 'height' not in data['size']:
                    return {'error': 'Size must contain width and height'}, 400
                
                # Insert overlay
                result = mongo.db.overlays.insert_one(data)
                data['_id'] = str(result.inserted_id)
                
                return data, 201
                
            except Exception as e:
                return {'error': str(e)}, 500

    @overlay_api.route('/<string:overlay_id>')
    class Overlay(Resource):
        @overlay_api.doc('get_overlay')
        def get(self, overlay_id):
            """Retrieve a specific overlay setting"""
            try:
                # Validate ObjectId
                try:
                    object_id = ObjectId(overlay_id)
                except InvalidId:
                    return {'error': 'Invalid overlay ID format'}, 400
                
                overlay = mongo.db.overlays.find_one({'_id': object_id})
                if not overlay:
                    return {'error': 'Overlay not found'}, 404
                
                return json.loads(json.dumps(overlay, cls=JSONEncoder)), 200
                
            except Exception as e:
                return {'error': str(e)}, 500

        @overlay_api.doc('update_overlay')
        @overlay_api.expect(overlay_model)
        def put(self, overlay_id):
            """Update an existing overlay setting"""
            try:
                # Validate ObjectId
                try:
                    object_id = ObjectId(overlay_id)
                except InvalidId:
                    return {'error': 'Invalid overlay ID format'}, 400
                
                data = request.get_json()
                
                # Check if overlay exists
                if not mongo.db.overlays.find_one({'_id': object_id}):
                    return {'error': 'Overlay not found'}, 404
                
                # Update overlay
                result = mongo.db.overlays.update_one(
                    {'_id': object_id},
                    {'$set': data}
                )
                
                if result.modified_count:
                    updated_overlay = mongo.db.overlays.find_one({'_id': object_id})
                    return json.loads(json.dumps(updated_overlay, cls=JSONEncoder)), 200
                else:
                    return {'error': 'No changes made'}, 400
                    
            except Exception as e:
                return {'error': str(e)}, 500

        @overlay_api.doc('delete_overlay')
        def delete(self, overlay_id):
            """Delete an overlay setting"""
            try:
                # Validate ObjectId
                try:
                    object_id = ObjectId(overlay_id)
                except InvalidId:
                    return {'error': 'Invalid overlay ID format'}, 400
                
                result = mongo.db.overlays.delete_one({'_id': object_id})
                
                if result.deleted_count:
                    return {'message': 'Overlay deleted successfully'}, 200
                else:
                    return {'error': 'Overlay not found'}, 404
                    
            except Exception as e:
                return {'error': str(e)}, 500

    return overlay_api