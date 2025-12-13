from django.db import models
from patients.models import Patient

class OrganDonor(models.Model):
    patient = models.OneToOneField(Patient, on_delete=models.CASCADE, related_name='organ_donor_profile')
    organ_to_donate = models.CharField(max_length=50)
    blood_type = models.CharField(max_length=5)
    contact_number = models.CharField(max_length=15)

    def __str__(self):
        return f"Organ Donor: {self.patient.user.last_name}"
