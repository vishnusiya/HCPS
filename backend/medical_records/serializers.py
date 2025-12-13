from rest_framework import serializers
from .models import MedicalRecord

class MedicalRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicalRecord
        fields = ('id', 'patient', 'doctor', 'visit_date', 'diagnosis', 'prescription', 'notes')
