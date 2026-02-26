"""
Google Sheets integration for logging sample requests and inquiries
"""
import gspread
from oauth2client.service_account import ServiceAccountCredentials
from django.conf import settings
import os
from datetime import datetime


class GoogleSheetsService:
    """Service to handle Google Sheets logging"""
    
    def __init__(self):
        try:
            self.scope = [
                'https://spreadsheets.google.com/feeds',
                'https://www.googleapis.com/auth/drive'
            ]
            
            # Check if credentials file exists
            if os.path.exists(settings.GOOGLE_SHEETS_KEY_FILE):
                self.credentials = ServiceAccountCredentials.from_json_keyfile_name(
                    settings.GOOGLE_SHEETS_KEY_FILE,
                    self.scope
                )
                self.client = gspread.authorize(self.credentials)
                self.is_configured = True
            else:
                self.is_configured = False
        except Exception as e:
            print(f"Google Sheets not configured: {e}")
            self.is_configured = False
    
    def log_sample_request(self, product_name, email, phone, message=''):
        """Log sample request to Google Sheet"""
        if not self.is_configured:
            return False
        
        try:
            sheet = self.client.open_by_key(settings.GOOGLE_SHEETS_FORM_ID)
            worksheet = sheet.get_worksheet(0)
            
            row = [
                datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                product_name,
                email,
                phone,
                message
            ]
            
            worksheet.append_row(row)
            return True
        except Exception as e:
            print(f"Error logging to Google Sheets: {e}")
            return False
    
    def log_contact_form(self, name, email, phone, message):
        """Log contact form submission"""
        if not self.is_configured:
            return False
        
        try:
            sheet = self.client.open_by_key(settings.GOOGLE_SHEETS_FORM_ID)
            worksheet = sheet.get_worksheet(1)  # Second worksheet for contact
            
            row = [
                datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                name,
                email,
                phone,
                message,
                'New'
            ]
            
            worksheet.append_row(row)
            return True
        except Exception as e:
            print(f"Error logging to Google Sheets: {e}")
            return False
    
    def log_order(self, order_id, user_email, total_amount):
        """Log order to Google Sheet"""
        if not self.is_configured:
            return False
        
        try:
            sheet = self.client.open_by_key(settings.GOOGLE_SHEETS_FORM_ID)
            worksheet = sheet.get_worksheet(2)  # Third worksheet for orders
            
            row = [
                datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                order_id,
                user_email,
                total_amount,
                'Processing'
            ]
            
            worksheet.append_row(row)
            return True
        except Exception as e:
            print(f"Error logging to Google Sheets: {e}")
            return False
