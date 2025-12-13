from django.db import models
from accounts.models import User

class OrganDonors(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, primary_key=True, related_name='organ_donor_profile')
    organ_type = models.CharField(max_length=100)
    blood_group = models.CharField(max_length=5)
    status = models.CharField(max_length=50, default='Active') # e.g., Active, Inactive, Donated
    registration_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Donor: {self.user.username} - {self.organ_type} ({self.blood_group})"

class Organ(models.Model):
    ORGAN_STATUS_CHOICES = (
        ('AVAILABLE', 'Available'),
        ('ALLOCATED', 'Allocated'),
        ('TRANSPLANTED', 'Transplanted'),
        ('UNAVAILABLE', 'Unavailable'),
    )
    donor = models.ForeignKey(OrganDonors, on_delete=models.SET_NULL, null=True, blank=True, related_name='donated_organs')
    organ_type = models.CharField(max_length=100)
    blood_type = models.CharField(max_length=5)
    compatibility = models.CharField(max_length=50, blank=True, null=True) # e.g., High, Medium, Low
    location = models.CharField(max_length=100) # Hospital location or region
    status = models.CharField(max_length=50, choices=ORGAN_STATUS_CHOICES, default='AVAILABLE')
    listed_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.organ_type} ({self.blood_type}) - {self.location} [{self.status}]"