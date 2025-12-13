from rest_framework import viewsets, permissions
from .models import MedicalRecord
from .serializers import MedicalRecordSerializer
from core.permissions import IsDoctorUser, IsPatientUser
from patients.models import Patient
from doctors.models import Doctor

class MedicalRecordViewSet(viewsets.ModelViewSet):
    queryset = MedicalRecord.objects.all()
    serializer_class = MedicalRecordSerializer

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update']:
            self.permission_classes = [IsDoctorUser]
        elif self.action in ['list', 'retrieve']:
            self.permission_classes = [permissions.IsAuthenticated]
        return super().get_permissions()

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return MedicalRecord.objects.all()
        elif user.role == 'doctor':
            doctor = Doctor.objects.get(user=user)
            return MedicalRecord.objects.filter(doctor=doctor)
        elif user.role == 'patient':
            patient = Patient.objects.get(user=user)
            return MedicalRecord.objects.filter(patient=patient)
        return MedicalRecord.objects.none()

    def perform_create(self, serializer):
        doctor = Doctor.objects.get(user=self.request.user)
        serializer.save(doctor=doctor)
