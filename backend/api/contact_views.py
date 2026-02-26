"""
Contact form and messaging views
"""
from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from api.services.google_sheets import GoogleSheetsService
from django.core.mail import send_mail
from django.conf import settings


class ContactViewSet(viewsets.ViewSet):
    """Contact form submission"""
    permission_classes = [permissions.AllowAny]
    
    @action(detail=False, methods=['post'])
    def submit(self, request):
        """Submit contact form"""
        data = request.data
        
        # Validate required fields
        required_fields = ['name', 'email', 'phone', 'message']
        if not all(field in data for field in required_fields):
            return Response({
                'error': 'Missing required fields'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            # Log to Google Sheets
            gs_service = GoogleSheetsService()
            gs_service.log_contact_form(
                name=data['name'],
                email=data['email'],
                phone=data['phone'],
                message=data['message']
            )
            
            # Send email notification (optional)
            try:
                send_mail(
                    subject=f"New Contact Form: {data['name']}",
                    message=data['message'],
                    from_email=settings.EMAIL_HOST_USER,
                    recipient_list=['info@charmcaster.com'],
                    fail_silently=True,
                )
            except:
                pass  # Email not configured, but form still logged
            
            return Response({
                'message': 'Thank you! We will contact you soon.',
            }, status=status.HTTP_201_CREATED)
        
        except Exception as e:
            return Response({
                'error': 'Failed to submit contact form'
            }, status=status.HTTP_400_BAD_REQUEST)
