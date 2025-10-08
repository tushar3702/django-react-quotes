from django.http import JsonResponse, response
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, login
import json
from users.models import User


@csrf_exempt
def Sign_Up(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body.decode('utf-8'))
            username = data.get('username')
            email = data.get('email')
            password = data.get('password')
            cpassword = data.get('cpassword')


            if not all([username, email, password, cpassword]):
                return JsonResponse({'error': "Missing required fields!"}, status=400)     
            
            if password != cpassword:
                return JsonResponse({'message': "Passwords do not match!"}, status=400) 
            
            if User.objects.filter(email=email).exists():
                return JsonResponse({'error': "Email already registered!"}, status=400)

            User.objects.create(username = username, email = email, password = password)
            return JsonResponse({'message': "User Sign Up Successfully!"}, status=201) 
        except json.JSONDecodeError:
            return JsonResponse({'error': "Invalid Json!"}, status=400) 
    return JsonResponse({'error': "Invalid Method"}, status=405) 


@csrf_exempt
def Login(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body.decode('utf-8'))
            email = data.get('email')
            password = data.get('password')

            if email and password:
                user = User.objects.filter(email=email, password=password).first()
                if user: 

                    request.session['username'] = user.username
                    request.session['email'] = user.email
                    return JsonResponse({'message': "User logged In Successfully"}, status=200) 
                return JsonResponse({'error': "No Record Found!"}, status=400) 
            return JsonResponse({'error': "Missing required fields!"}, status=405)     
        except json.JSONDecodeError:
            return JsonResponse({'error': "Invalid Credencial!"}, status=404) 
    return JsonResponse({'error': "Invalid Method"}, status=400) 

def Get_Session(request):
    username = request.session.get('username')
    email = request.session.get('email')
    print(username,"==================================", email)
    if username:
        return JsonResponse({
            'logged_in': True,
            'username': username,
            'email': email
        })
    return JsonResponse({'logged_in': False})



@csrf_exempt
def Log_Out(request):
    if request.method == 'POST':
        try:
            request.session.flush()  # Deletes all session data and the session cookie
            return JsonResponse({'message': "Logged Out Successfully!"}, status=200)
        except:
            return JsonResponse({'error': "failed to Logged Out!"}, status=400)
    return JsonResponse({'error': "Invalid Method!"}, status=405)
