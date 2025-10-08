from django.urls import path
from users.views import *

urlpatterns = [
    path('api/sign_up/', Sign_Up, name='sign_up'),
    path('api/login/', Login, name='login'),
    path('api/session/', Get_Session, name='session'),
    path('api/log_out/', Log_Out, name='log_out'),
]
# http://127.0.0.1:8000/users/api/log_out/
