from django.contrib.auth.models import User
from django.db import models

class UserProfile(models.Model):
    """Extended user profile for additional information"""
    COMPANY_CHOICES = [
        ('topstar', 'Topstar (Wholesale)'),
        ('charmcaster', 'Charmcaster'),
        ('both', 'Both'),
    ]
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    phone = models.CharField(max_length=15, blank=True)
    company_type = models.CharField(max_length=20, choices=COMPANY_CHOICES, default='charmcaster')
    is_admin = models.BooleanField(default=False)
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'user_profile'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.username} - {self.company_type}"


class AdminPanel(models.Model):
    """Admin actions log"""
    admin = models.ForeignKey(User, on_delete=models.CASCADE)
    action = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'admin_panel'
        ordering = ['-timestamp']
    
    def __str__(self):
        return f"{self.admin.username} - {self.action}"
