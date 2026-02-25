from django.db import models
from api.product.models import Product
from api.user.models import CustomerUser
# Create your models here.
class order(models.Model):
    user = models.ForeignKey(CustomerUser, on_delete=models.CASCADE,null=True)
    product = models.ManyToManyField(Product,related_name='orders',null=True)
    total_price = models.DecimalField(max_digits=10, decimal_places=2,null=True)
    
    def  __str__(self):
        return f"Order {self.id} by {self.user}"