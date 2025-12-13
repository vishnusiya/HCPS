from rest_framework import viewsets, permissions
from .models import OrganDonor
from .serializers import OrganDonorSerializer
from core.permissions import IsPatientUser, IsDoctorUser, IsAdminUser
from patients.models import Patient

class OrganDonationViewSet(viewsets.ModelViewSet):
    queryset = OrganDonor.objects.all()
    serializer_class = OrganDonorSerializer

    def get_permissions(self):
        if self.action == 'create':
            self.permission_classes = [IsPatientUser]
        elif self.action in ['list', 'retrieve']:
            self.permission_classes = [IsDoctorUser | IsAdminUser]
        else:
            self.permission_classes = [permissions.IsAuthenticated]
        return super().get_permissions()

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin' or user.role == 'doctor':
            return OrganDonor.objects.all()
        elif user.role == 'patient':
            patient = Patient.objects.get(user=user)
            return OrganDonor.objects.filter(patient=patient)
        return OrganDonor.objects.none()

    def perform_create(self, serializer):
        patient = Patient.objects.get(user=self.request.user)
        serializer.save(patient=patient)
