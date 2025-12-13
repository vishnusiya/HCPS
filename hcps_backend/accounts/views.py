from rest_framework import generics, status
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from .serializers import UserSerializer, DoctorProfileSerializer, PatientProfileSerializer
from .models import DoctorProfile, PatientProfile

User = get_user_model()

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()

        role = user.role
        if role == 'DOCTOR':
            DoctorProfile.objects.create(user=user)
        elif role == 'PATIENT':
            PatientProfile.objects.create(user=user)
        # Admin profile is not created here, assumed to be created via Django admin

        headers = self.get_success_headers(serializer.data)
        return Response(
            {"message": "User registered successfully", "user_id": user.id, "role": user.role},
            status=status.HTTP_201_CREATED,
            headers=headers
        )