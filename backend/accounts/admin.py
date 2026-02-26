from django.contrib import admin
from accounts.models import UserProfile, AdminPanel

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'company_type', 'is_verified', 'created_at']
    list_filter = ['company_type', 'is_verified', 'created_at']
    search_fields = ['user__username', 'user__email']

@admin.register(AdminPanel)
class AdminPanelAdmin(admin.ModelAdmin):
    list_display = ['admin', 'action', 'timestamp']
    list_filter = ['timestamp']
    search_fields = ['admin__username', 'action']
    readonly_fields = ['timestamp']
