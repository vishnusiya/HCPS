from djoser.serializers import UserCreateSerializer as BaseUserCreateSerializer
from djoser.serializers import UserSerializer as BaseUserSerializer
from rest_framework import serializers
from .models import CustomUser

class UserCreateSerializer(BaseUserCreateSerializer):
    class Meta(BaseUserCreateSerializer.Meta):
        model = CustomUser
        fields = (
            'id', 'username', 'email', 'password', 'role',
            'phone_number', 'address', 'date_of_birth', 'blood_type',
            'specialization', 'license_number'
        )

class UserSerializer(BaseUserSerializer):
    class Meta(BaseUserCreateSerializer.Meta):
        model = CustomUser
        fields = ('id', 'username', 'email', 'role',
                  'phone_number', 'address', 'date_of_birth', 'blood_type',
                  'specialization', 'license_number')