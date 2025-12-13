from rest_framework import serializers
from .models import OrganDonor

class OrganDonorSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrganDonor
        fields = ('id', 'patient', 'organ_to_donate', 'blood_type', 'contact_number')
