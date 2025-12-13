from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('accounts.urls')),
    path('api/', include('appointments.urls')),
    path('api/', include('doctors.urls')),
    path('api/', include('patients.urls')),
    path('api/', include('medical_records.urls')),
    path('api/', include('organ_donation.urls')),
    path('api/', include('feedback.urls')),
]
