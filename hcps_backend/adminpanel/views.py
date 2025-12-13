from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework import generics # Import generics
# from rest_framework.permissions import IsAdminUser # Will be used with authentication
from accounts.models import DoctorProfile, PatientProfile, User # Import User
from appointments.models import Appointment
from feedback.models import Feedback
from organs.models import OrganDonors
from .serializers import DoctorProfileAdminSerializer, PatientProfileAdminSerializer, DoctorCreateSerializer, PatientCreateSerializer # Import PatientCreateSerializer

class AdminDashboardView(APIView):
    # permission_classes = [IsAdminUser] # Will be used with authentication

    def get(self, request, *args, **kwargs):
        total_doctors = DoctorProfile.objects.count()
        total_patients = PatientProfile.objects.count()
        total_appointments = Appointment.objects.count()
        new_feedback = Feedback.objects.filter(created_at__gte='2025-12-01').count() # Example: feedback since a date
        total_organ_donors = OrganDonors.objects.count()

        data = {
            "total_doctors": total_doctors,
            "total_patients": total_patients,
            "total_appointments": total_appointments,
            "new_feedback": new_feedback,
            "total_organ_donors": total_organ_donors,
        }
        return Response(data, status=status.HTTP_200_OK)

class DoctorListView(generics.ListAPIView):
    queryset = DoctorProfile.objects.all()
    serializer_class = DoctorProfileAdminSerializer
    # permission_classes = [IsAdminUser] # Will be used with authentication

class DoctorCreateView(generics.CreateAPIView):
    queryset = DoctorProfile.objects.all()
    serializer_class = DoctorCreateSerializer
    # permission_classes = [IsAdminUser] # Will be used with authentication

class PatientListView(generics.ListAPIView):
    queryset = PatientProfile.objects.all()
    serializer_class = PatientProfileAdminSerializer
    # permission_classes = [IsAdminUser] # Will be used with authentication

class PatientCreateView(generics.CreateAPIView):
    queryset = PatientProfile.objects.all()
    serializer_class = PatientCreateSerializer
    # permission_classes = [IsAdminUser] # Will be used with authentication
