from django.db import models
from patients.models import Patient
from doctors.models import Doctor

class Feedback(models.Model):
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='feedbacks')
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='feedbacks')
    rating = models.PositiveIntegerField()
    comment = models.TextField()
    date_submitted = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Feedback from {self.patient.user.last_name} for Dr. {self.doctor.user.last_name}"
