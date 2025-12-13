from django.contrib import admin
from django.urls import path, include
from . import views


urlpatterns = [
    path('', views.index, name='index'),
    path('admin/', admin.site.urls),
    path('api/auth/', include('djoser.urls')),
    path('api/auth/', include('djoser.urls.authtoken')),
    # path('api/', include('appointments.urls')),
    # path('api/', include('doctors.urls')),
    # path('api/', include('patients.urls')),
    # path('api/', include('medical_records.urls')),
    # path('api/', include('organ_donation.urls')),
    
]
