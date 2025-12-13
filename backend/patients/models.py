from django.db import models
from accounts.models import CustomUser

class Patient(models.Model):
    user = models.OneToOneField(CustomUser, on_delete=models.CASCADE, related_name='patient_profile')
    date_of_birth = models.DateField()
    address = models.TextField()
    phone_number = models.CharField(max_length=15)
    blood_type = models.CharField(max_length=5)

    def __str__(self):
        return f"{self.user.first_name} {self.user.last_name}"
