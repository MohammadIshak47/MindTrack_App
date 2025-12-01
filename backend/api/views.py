from rest_framework import viewsets, status, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from django.db.models import Count, Avg
from django.utils import timezone
from datetime import timedelta
from itertools import chain
from .models import Habit, MoodEntry, ProductivityEntry, Insight
from .serializers import (
    UserSerializer, HabitSerializer, MoodEntrySerializer,
    ProductivityEntrySerializer, InsightSerializer
)

class SignupView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            # Mock OTP: In a real app, send email/SMS here.
            # For now, we just return a success message.
            return Response({
                "message": "User created successfully. Please login.",
                "user": serializer.data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        user = authenticate(email=email, password=password)
        if user:
            token, created = Token.objects.get_or_create(user=user)
            return Response({
                "token": token.key,
                "user_id": user.pk,
                "email": user.email,
                "full_name": user.full_name
            })
        return Response({"error": "Invalid Credentials"}, status=status.HTTP_400_BAD_REQUEST)

class HabitViewSet(viewsets.ModelViewSet):
    serializer_class = HabitSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Habit.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class MoodViewSet(viewsets.ModelViewSet):
    serializer_class = MoodEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return MoodEntry.objects.filter(user=self.request.user).order_by('-date', '-created_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class ProductivityViewSet(viewsets.ModelViewSet):
    serializer_class = ProductivityEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return ProductivityEntry.objects.filter(user=self.request.user).order_by('-date', '-created_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class InsightViewSet(viewsets.ModelViewSet):
    serializer_class = InsightSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Insight.objects.filter(user=self.request.user).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class AnalyticsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        today = timezone.now().date()
        seven_days_ago = today - timedelta(days=7)

        # Mood Trend (last 7 days)
        mood_trend = MoodEntry.objects.filter(
            user=user, date__gte=seven_days_ago
        ).values('date', 'mood', 'energy_level').order_by('date')

        # Productivity Trend (last 7 days)
        productivity_trend = ProductivityEntry.objects.filter(
            user=user, date__gte=seven_days_ago
        ).values('date', 'score', 'focus_hours', 'tasks_completed').order_by('date')

        # Habits by Category
        habits_by_category = Habit.objects.filter(user=user).values('category').annotate(count=Count('id'))

        # Summary Statistics
        total_active_habits = Habit.objects.filter(user=user).count()
        mood_entries_count = MoodEntry.objects.filter(user=user).count()
        productivity_entries_count = ProductivityEntry.objects.filter(user=user).count()
        
        # Avg Mood (This is tricky with text, but we can avg energy level)
        avg_energy = MoodEntry.objects.filter(user=user, date__gte=seven_days_ago).aggregate(Avg('energy_level'))

        # Recent Activity (Combined Mood + Productivity)
        recent_moods = MoodEntry.objects.filter(user=user).order_by('-created_at')[:5]
        recent_productivity = ProductivityEntry.objects.filter(user=user).order_by('-created_at')[:5]
        
        recent_activity = sorted(
            chain(recent_moods, recent_productivity),
            key=lambda instance: instance.created_at,
            reverse=True
        )[:5]
        
        recent_activity_data = []
        for item in recent_activity:
            if isinstance(item, MoodEntry):
                recent_activity_data.append({
                    'type': 'mood',
                    'mood': item.mood,
                    'energy': item.energy_level,
                    'date': item.created_at
                })
            elif isinstance(item, ProductivityEntry):
                recent_activity_data.append({
                    'type': 'productivity',
                    'score': item.score,
                    'tasks': item.tasks_completed,
                    'date': item.created_at
                })

        return Response({
            "mood_trend": mood_trend,
            "productivity_trend": productivity_trend,
            "habits_by_category": habits_by_category,
            "recent_activity": recent_activity_data,
            "summary": {
                "total_active_habits": total_active_habits,
                "mood_entries_count": mood_entries_count,
                "productivity_entries_count": productivity_entries_count,
                "avg_energy_last_7_days": avg_energy['energy_level__avg']
            }
        })
