from rest_framework import serializers
from .models import order

class OrderSerializer(serializers.HyperlinkedModelSerializer):
    class Meta:
        model = order
        fields ='__all__'
        # TODO : add product and quantity
