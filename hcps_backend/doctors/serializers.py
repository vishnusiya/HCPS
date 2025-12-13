from rest_framework import serializers
from accounts.models import DoctorProfile
from appointments.models import Appointment
from medical.models import MedicalHistory

class DoctorProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = DoctorProfile
        fields = '__all__'
        read_only_fields = ('user',)

class DoctorAppointmentSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(source='patient.user.username', read_only=True)

    class Meta:
        model = Appointment
        fields = ['id', 'patient_name', 'date_time', 'status', 'reason']

class DoctorMedicalHistorySerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(source='patient.user.username', read_only=True)

    class Meta:
        model = MedicalHistory
        fields = ['id', 'patient_name', 'diagnosis', 'date']
