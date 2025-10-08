from django.shortcuts import render
from django.http import HttpResponse, JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import Quote
import json


def Get_Qoutes(request):
    try:
        if request.method == 'GET':
            data = Quote.objects.values('id', 'text', 'author', 'created_at')
            quotes = list(data) 
            return JsonResponse({"lists": quotes}, safe=False)
        else:
            return JsonResponse({"error": "Invalid Method:)"}, status=400)
    except:
        return JsonResponse({"error": "Invalid Json"}, status=405)


from django.http import JsonResponse
from .models import Quote

def Random_Qoute(request):
    if request.method != 'GET':
        return JsonResponse({"error": "Invalid method. Use GET only."}, status=400)

    try:
        quote = Quote.objects.order_by('?').values('text', 'author').first()

        if not quote:
            return JsonResponse({"error": "No quotes available."}, status=404)

        return JsonResponse({"quote": quote}, safe=False)

    except Exception as e:
        print(f"Error fetching quote: {e}")
        return JsonResponse({"error": "Something went wrong while fetching the quote."}, status=500)
 

def Get_Qoute(request, pk):
    if request.method == 'GET':
        try:
            data = Quote.objects.filter(id=pk).values('id', 'text', 'author', 'created_at')
            quotes = list(data) 
            return JsonResponse({"lists": quotes}, safe=False)
        except:
            return JsonResponse({"error": "Invalid Json"}, status=405)
    else:
        return JsonResponse({"error": "Invalid Method:)"}, status=400)

@csrf_exempt
def Save_Qoute(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body.decode('utf-8'))
            text = data.get('text')
            author = data.get('author', 'Anonymous')  # default value

            if text:  
                Quote.objects.create(text=text, author=author)
                return JsonResponse({"message": "Quote Successfully Submitted!"}, status=201)
            else:
                return JsonResponse({"error": "Missing 'text' field"}, status=400)

        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON format"}, status=400)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Invalid Method"}, status=405)

@csrf_exempt
def Delete_Qoute(request, pk):
    if request.method == 'DELETE':
        try:
            data = Quote.objects.filter(id=pk)
            data.delete()
            return JsonResponse({"message": "Record Successfully Deleted"}, status=200)
        except:
            return JsonResponse({"error": "No Record Find!"}, status=405)
    else:
        return JsonResponse({"error": "Invalid Method:)"}, status=400)

@csrf_exempt
def Update_Qoute(request, pk):
    if request.method == 'PUT':
        try:
            qoute = Quote.objects.get(id=pk)
            print(qoute)
            data = json.loads(request.body.decode('utf-8'))

            qoute.text = data.get('text', qoute.text)
            qoute.author = data.get('author', qoute.author)
            qoute.save()

            return JsonResponse({"message": "Record Successfully Updated!"}, status=200)
        except:
            return JsonResponse({"error": "No Record found!"}, status=404)
    else:
        return JsonResponse({"error": "Invalid Method:)"}, status=400)
