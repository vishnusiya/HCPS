from django.http import HttpResponse

def index(request):
    return HttpResponse("<h1>Welcome to the HCPS Backend API</h1><p>This is the backend for the Health Care Provision System. The frontend is served separately.</p><p>Available API endpoints are under <code>/api/</code>.</p>")