from rest_framework import viewsets, permissions
from .models import Appointment
from .serializers import AppointmentSerializer
from core.permissions import IsAdminUser, IsDoctorUser, IsPatientUser
from doctors.models import Doctor
from patients.models import Patient

class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer

    def get_permissions(self):
        if self.action == 'create':
            self.permission_classes = [IsPatientUser]
        elif self.action in ['update', 'partial_update']:
            self.permission_classes = [IsDoctorUser]
        elif self.action in ['list', 'retrieve', 'destroy']:
            self.permission_classes = [permissions.IsAuthenticated]
        return super().get_permissions()

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return Appointment.objects.all()
        elif user.role == 'doctor':
            doctor = Doctor.objects.get(user=user)
            return Appointment.objects.filter(doctor=doctor)
        elif user.role == 'patient':
            patient = Patient.objects.get(user=user)
            return Appointment.objects.filter(patient=patient)
        return Appointment.objects.none()

    def perform_create(self, serializer):
        patient = Patient.objects.get(user=self.request.user)
        serializer.save(patient=patient)
