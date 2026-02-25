from django.db import models


# Create your models here.
class category(models.Model):
    name =  models.CharField(max_length=100)
    description =  models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    update_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name