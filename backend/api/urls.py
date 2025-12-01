from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    SignupView, LoginView, HabitViewSet, MoodViewSet,
    ProductivityViewSet, InsightViewSet, AnalyticsView
)

router = DefaultRouter()
router.register(r'habits', HabitViewSet, basename='habit')
router.register(r'moods', MoodViewSet, basename='mood')
router.register(r'productivity', ProductivityViewSet, basename='productivity')
router.register(r'insights', InsightViewSet, basename='insight')

urlpatterns = [
    path('signup/', SignupView.as_view(), name='signup'),
    path('login/', LoginView.as_view(), name='login'),
    path('analytics/', AnalyticsView.as_view(), name='analytics'),
    path('', include(router.urls)),
]
