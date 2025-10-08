from django.db import models
from django.core.validators import MinLengthValidator

class User(models.Model):
    username = models.CharField(max_length=150)
    email = models.EmailField(max_length=254, unique=True)
    password = models.CharField(
        max_length=128,  # hash length
        validators=[MinLengthValidator(4)]
    )

    def __str__(self):
        return self.username
