from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import AnonymousUser # Import AnonymousUser
# from rest_framework.permissions import IsAuthenticated # Commented out for testing
from accounts.models import DoctorProfile, PatientProfile
from appointments.models import Appointment
from medical.models import MedicalHistory
from datetime import datetime

class DoctorDashboardView(APIView):
    # permission_classes = [IsAuthenticated] # Commented out for testing

    def get(self, request, *args, **kwargs):
        doctor_profile = None
        if request.user.is_authenticated:
            try:
                doctor_profile = request.user.doctor_profile
            except DoctorProfile.DoesNotExist:
                pass # Handle case where authenticated user doesn't have a doctor profile
        
        # If not authenticated or no doctor profile, try to get the first doctor profile for testing
        if not doctor_profile:
            doctor_profile = DoctorProfile.objects.first()
            if not doctor_profile:
                return Response({"detail": "No doctor profiles found in the system."}, status=status.HTTP_404_NOT_FOUND)

        upcoming_appointments_count = Appointment.objects.filter(
            doctor=doctor_profile,
            date_time__gte=datetime.now(),
            status__in=['PENDING', 'CONFIRMED']
        ).count()

        total_patients_count = Appointment.objects.filter(
            doctor=doctor_profile
        ).values('patient').distinct().count()

        # Placeholder for pending requests count (e.g., new patient requests, prescription refills)
        pending_requests_count = 0 # This would require a dedicated request system

        recent_patients_data = []
        recent_appointments = Appointment.objects.filter(
            doctor=doctor_profile
        ).order_by('-date_time')[:3] # Get last 3 appointments

        for appt in recent_appointments:
            recent_patients_data.append({
                'id': appt.patient.user.id,
                'name': appt.patient.user.username,
                'lastVisit': appt.date_time.strftime('%Y-%m-%d'),
            })

        data = {
            "upcoming_appointments": upcoming_appointments_count,
            "total_patients": total_patients_count,
            "pending_requests": pending_requests_count,
            "recent_patients": recent_patients_data,
            "doctor_name": doctor_profile.user.username, # Use doctor_profile's username
            "doctor_email": doctor_profile.user.email,   # Use doctor_profile's email
        }
        return Response(data, status=status.HTTP_200_OK)
