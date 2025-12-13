from django.db import models
from accounts.models import PatientProfile, DoctorProfile

class MedicalHistory(models.Model):
    patient = models.ForeignKey(PatientProfile, on_delete=models.CASCADE, related_name='medical_history')
    doctor = models.ForeignKey(DoctorProfile, on_delete=models.SET_NULL, null=True, blank=True, related_name='patient_records')
    diagnosis = models.CharField(max_length=255)
    treatment = models.TextField()
    date = models.DateField(auto_now_add=True) # Date of record creation

    def __str__(self):
        return f"Medical History for {self.patient.user.username} - {self.diagnosis} on {self.date}"