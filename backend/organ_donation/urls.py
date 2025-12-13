from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import OrganDonationViewSet

router = DefaultRouter()
router.register(r'organ-donors', OrganDonationViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
