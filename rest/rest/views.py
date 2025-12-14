from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import json, logging, os
from pymongo import MongoClient
from dotenv import load_dotenv
from bson import ObjectId
from bson.errors import InvalidId
from datetime import datetime,timezone
load_dotenv()

mongo_uri = 'mongodb://' + os.environ["MONGO_HOST"] + ':' + os.environ["MONGO_PORT"]
db = MongoClient(mongo_uri)['test_db']
# print("Connected to MongoDB at {}".format(mongo_uri))

class TodoListView(APIView):

    def get(self, request):
        todos = []

        for todo in db.todos.find({"completed":False}):
            todos.append({
                "id": str(todo["_id"]),
                "title": todo.get("title"),
                "completed": todo.get("completed", False),
                "DateCreated": todo.get("DateCreated"),
                "updatedAt": todo.get("updatedAt")
            })
        return Response(todos, status=status.HTTP_200_OK)
        
    def post(self, request):
        data = request.data

        todo = {
            "title": data.get("title"),
            "completed": data.get("completed", False),
            "DateCreated": datetime.now(timezone.utc),
            "updatedAt": datetime.now(timezone.utc)
        }

        db.todos.insert_one(todo)
        return Response(
            {"message": "Todo created"},
            status=status.HTTP_201_CREATED
        )
    
    def patch(self, request, todo_id):
    # 1. Validate id
        try:
            todo_id = ObjectId(todo_id)
        except InvalidId:
            return Response(
                {"error": "Invalid todo id"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # 2. Get completed value
        completed = request.data.get("completed")
        if completed is None:
            return Response(
                {"error": "completed field is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # 3. Update todo
        result = db.todos.update_one(
            {"_id": todo_id},
            {
                "$set": {
                    "completed": completed,
                    "updatedAt": datetime.now(timezone.utc)
                }
            }
        )

        if result.matched_count == 0:
            return Response(
                {"error": "Todo not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        # 4. Fetch updated todo
        todo = db.todos.find_one({"_id": todo_id})

        return Response({
            "id": str(todo["_id"]),
            "title": todo["title"],
            "completed": todo["completed"],
            "DateCreated": todo.get("DateCreated"),
            "updatedAt": todo.get("updatedAt")
        })