from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from .serializers import UserSerializer
from .models import CustomerUser
from django.http import JsonResponse
from django.contrib.auth import get_user_model
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import login, logout
import random
import re

# Create your views here.

def generate_session_token(length=10):
    return ''.join(random.SystemRandom().choice([chr(i) for i in range(97, 123)] + [str(i) for i in range(10)]) for _ in range(length))
@csrf_exempt
def signin(request):
    if not request.method == 'POST':
        return JsonResponse({'error':'send a post request with valid paramenter only'})
    
    username = request.POST['email']
    password = request.POST['password']
# validation part
    if not    re.match("^[\w\.\+\-]+\@[\w]+\.[a-z]{2,3}$",username):
         return JsonResponse({'error':'enter a valid email'})
    
    if len(password) < 3:
        return JsonResponse({'error':'password need to be at least of 3 charecter'})
    
    userModel = get_user_model()

    try:
        user = userModel.objects.get(email=username)

        if user.check_password(password):
           

            if user.session_token !="0":#if the token is already  genarated then it will not allow to create new one
                user.session_token = "0"#generate_session_token()
                user.save()
                return JsonResponse({'error':'Previous session exists!'})
            
            token = generate_session_token()
            user.session_token = token#generate_session_tag()
            user.save()
            login(request,user)
            usr_dict = userModel.objects.filter(email=username).values().first()
            usr_dict.pop('password')
            return JsonResponse({'token': token, 'user': usr_dict})
        else:
            return JsonResponse({'error':'Invalid password'})
        

    except userModel.DoesNotExist:
        return JsonResponse({'error':'invalid email'})
    
def signout(request,id):
    logout(request)

    userModel = get_user_model()

    try:
        user = userModel.objects.get(pk=id)
        user.session_token = "0"#revoke the  current and set it as null or zero
        user.save()    

    except userModel.DoesNotExist:
        return JsonResponse({'error':'Invalid user ID'})
    return JsonResponse({'success':'Logout success'})    

    
class UserViewSet(viewsets.ModelViewSet):   #CreateAPIView, RetrieveUpdateDestroyAPIView
    permission_classes_by_action = {'create': [AllowAny]}

    queryset = CustomerUser.objects.all().order_by('id')
    serializer_class = UserSerializer

    def get_permissions(self):#overriding the  get_permissions method 
        try:
            return [permission() for permission in self.permission_classes_by_action[self.action]]
        except KeyError:
            return [permission() for permission in self.permission_classes]#default to a  general read-only access if no action specific rule
         

   