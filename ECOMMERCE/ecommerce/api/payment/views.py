from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.http import HttpResponse, JsonResponse
from django.contrib.auth.decorators import login_required
from django.contrib.auth import get_user_model
from django.views.decorators.csrf import csrf_exempt
import braintree
import json

gateway = braintree. BraintreeGateway(
    braintree.Configuration(
        braintree.Environment.Sandbox,
        merchant_id="mf2f68xqggrhhscg",
        public_key="r6g6m8qjzt2pzrjb",
        private_key="a69678f85692266e8220c3aeabff304d"
    )
)

@csrf_exempt
def validate_user_session(id, token):#check if user is logged in and has a valid session
    UserModel = get_user_model()
    try:
        user = UserModel.objects.get(pk=id)
        if user.session_token == token:
            return True
        return False
    except UserModel.DoesNotExist:
        return False
    
@csrf_exempt
def generate_token(request, id, token):
    if not validate_user_session (id, token):
        return JsonResponse({'error': 'Invalid session, Please login again'})
    return JsonResponse({'clientToken': gateway.client_token.generate()})  # return client token for client side use

@csrf_exempt

def process_payment(request, id, token):#process the payment using braintree
    try:
        data = json.loads(request.body.decode('utf-8'))# load request body to python dictionary and  decode it str

        if "paymentMethodNonce" not in data:
            raise KeyError("paymentMethodNonce not found in data")

        nonce_from_the_client = data["paymentMethodNonce"]
        amount_from_the_client = data["amount"]

        result = gateway.transaction.sale({ 
            "amount": amount_from_the_client,
            "payment_method_nonce": nonce_from_the_client,
            "options": {
                "submit_for_settlement": True 
            }
        })

        if result.is_success:
            return JsonResponse({
                "success": result.is_success,
                'transaction': {'id': result.transaction.id, 'amount': result.transaction.amount}
            })
        else:
            return JsonResponse({'error': True, 'success': False})

    except KeyError as e:
        return JsonResponse({'error': True, 'message': str(e)}, status=400)

    except Exception as e:
        return JsonResponse({'error': True, 'message': 'An error occurred on the server'}, status=500)

