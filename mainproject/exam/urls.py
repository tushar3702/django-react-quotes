from django.urls import path
from exam.views import * 

urlpatterns = [
    path('api/get_qoutes/', Get_Qoutes, name='get_qoutes'),
    path('api/get_qoute/<int:pk>/', Get_Qoute, name='get_qoute'),
    path('api/get_random/', Random_Qoute, name='get_random'),
    path('api/save_qoute/', Save_Qoute, name='save_qoute'),
    path('api/delete_qoute/<int:pk>/', Delete_Qoute, name='delete_qoute'),
    path('api/update_qoute/<int:pk>/', Update_Qoute, name='update_qoute'),
]