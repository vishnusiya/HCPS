from rest_framework import viewsets, permissions
from .models import Patient
from .serializers import PatientSerializer
from core.permissions import IsAdminUser, IsDoctorUser, IsPatientUser

class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer

    def get_permissions(self):
        if self.action == 'create' or self.action == 'destroy':
            self.permission_classes = [IsAdminUser]
        elif self.action == 'list':
            self.permission_classes = [permissions.IsAuthenticated]
        elif self.action == 'retrieve' or self.action == 'update' or self.action == 'partial_update':
            self.permission_classes = [permissions.IsAuthenticated]
        return super().get_permissions()

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return Patient.objects.all()
        elif user.role == 'doctor':
            # A doctor can see all patients for simplicity, or you can implement a more complex logic 
            # e.g., only patients who have an appointment with the doctor
            return Patient.objects.all()
        elif user.role == 'patient':
            return Patient.objects.filter(user=user)
        return Patient.objects.none()

    def perform_update(self, serializer):
        # Ensure patients can only update their own profile
        if self.request.user.role == 'patient':
            if serializer.instance.user != self.request.user:
                raise permissions.PermissionDenied("You do not have permission to edit this profile.")
        serializer.save()
