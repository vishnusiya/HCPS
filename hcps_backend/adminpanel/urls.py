from django.urls import path
from .views import AdminDashboardView, DoctorListView, PatientListView, DoctorCreateView, PatientCreateView # Import PatientCreateView

urlpatterns = [
    path('dashboard-stats/', AdminDashboardView.as_view(), name='admin_dashboard_stats'),
    path('doctors/', DoctorListView.as_view(), name='admin_doctor_list'),
    path('doctors/add/', DoctorCreateView.as_view(), name='admin_doctor_create'),
    path('patients/', PatientListView.as_view(), name='admin_patient_list'),
    path('patients/add/', PatientCreateView.as_view(), name='admin_patient_create'), # Add URL for patient creation
]
