from rest_framework import viewsets, permissions
from .models import Feedback
from .serializers import FeedbackSerializer
from core.permissions import IsPatientUser, IsDoctorUser, IsAdminUser
from patients.models import Patient
from doctors.models import Doctor

class FeedbackViewSet(viewsets.ModelViewSet):
    queryset = Feedback.objects.all()
    serializer_class = FeedbackSerializer

    def get_permissions(self):
        if self.action == 'create':
            self.permission_classes = [IsPatientUser]
        elif self.action in ['list', 'retrieve']:
            self.permission_classes = [IsDoctorUser | IsAdminUser | IsPatientUser]
        else:
            self.permission_classes = [IsAdminUser]
        return super().get_permissions()

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return Feedback.objects.all()
        elif user.role == 'doctor':
            doctor = Doctor.objects.get(user=user)
            return Feedback.objects.filter(doctor=doctor)
        elif user.role == 'patient':
            patient = Patient.objects.get(user=user)
            return Feedback.objects.filter(patient=patient)
        return Feedback.objects.none()

    def perform_create(self, serializer):
        patient = Patient.objects.get(user=self.request.user)
        # You might want to add logic here to ensure a patient can only give feedback 
        # for a doctor they've had a completed appointment with.
        serializer.save(patient=patient)
