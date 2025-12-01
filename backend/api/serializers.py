from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Habit, MoodEntry, ProductivityEntry, Insight

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('id', 'email', 'full_name', 'avatar', 'password')
    
    def create(self, validated_data):
        user = User.objects.create_user(
            email=validated_data['email'],
            password=validated_data['password'],
            full_name=validated_data.get('full_name', '')
        )
        return user

class HabitSerializer(serializers.ModelSerializer):
    class Meta:
        model = Habit
        fields = '__all__'
        read_only_fields = ('user', 'created_at')

class MoodEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = MoodEntry
        fields = '__all__'
        read_only_fields = ('user', 'created_at')

class ProductivityEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductivityEntry
        fields = '__all__'
        read_only_fields = ('user', 'created_at')

class InsightSerializer(serializers.ModelSerializer):
    class Meta:
        model = Insight
        fields = '__all__'
        read_only_fields = ('user', 'created_at')
