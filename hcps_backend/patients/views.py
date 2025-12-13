from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import AnonymousUser # Import AnonymousUser
# from rest_framework.permissions import IsAuthenticated # Commented out for testing
from accounts.models import PatientProfile
from medical.models import MedicalHistory
from appointments.models import Appointment
from django.db.models import Count
from datetime import datetime

class PatientDashboardView(APIView):
    # permission_classes = [IsAuthenticated] # Commented out for testing

    def get(self, request, *args, **kwargs):
        patient_profile = None
        if request.user.is_authenticated:
            try:
                patient_profile = request.user.patient_profile
            except PatientProfile.DoesNotExist:
                pass # Handle case where authenticated user doesn't have a patient profile
        
        # If not authenticated or no patient profile, try to get the first patient profile for testing
        if not patient_profile:
            patient_profile = PatientProfile.objects.first()
            if not patient_profile:
                return Response({"detail": "No patient profiles found in the system."}, status=status.HTTP_404_NOT_FOUND)

        # Dummy data for now, will be replaced with actual counts
        upcoming_appointments_count = Appointment.objects.filter(
            patient=patient_profile,
            date_time__gte=datetime.now(),
            status__in=['PENDING', 'CONFIRMED']
        ).count()

        total_medical_records_count = MedicalHistory.objects.filter(patient=patient_profile).count()

        # Placeholder for unread messages count
        unread_messages_count = 0 # This would require a messaging system

        # Next appointment details
        next_appointment = Appointment.objects.filter(
            patient=patient_profile,
            date_time__gte=datetime.now(),
            status__in=['PENDING', 'CONFIRMED']
        ).order_by('date_time').first()

        next_appointment_data = None
        if next_appointment:
            next_appointment_data = {
                'date': next_appointment.date_time.strftime('%Y-%m-%d'),
                'time': next_appointment.date_time.strftime('%H:%M %p'),
                'doctor_name': next_appointment.doctor.user.username,
                'doctor_specialty': next_appointment.doctor.specialization,
            }

        data = {
            "upcoming_appointments": upcoming_appointments_count,
            "total_medical_records": total_medical_records_count,
            "unread_messages": unread_messages_count,
            "next_appointment": next_appointment_data,
            "patient_name": patient_profile.user.username, # Use patient_profile's username
            "patient_email": patient_profile.user.email,   # Use patient_profile's email
        }
        return Response(data, status=status.HTTP_200_OK)
