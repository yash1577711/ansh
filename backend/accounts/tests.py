"""
View tests for API endpoints
"""
from django.test import TestCase, Client
from django.contrib.auth.models import User
from products.models import Company, Product
from accounts.models import UserProfile


class AuthenticationTests(TestCase):
    def setUp(self):
        self.client = Client()
        self.user_data = {
            'username': 'testuser',
            'email': 'test@example.com',
            'password': 'testpass123',
        }

    def test_user_registration(self):
        """Test user registration endpoint"""
        response = self.client.post('/api/auth/register/register/', {
            'username': 'newuser',
            'email': 'new@example.com',
            'password': 'newpass123',
            'password_confirm': 'newpass123',
        })
        self.assertEqual(response.status_code, 201)

    def test_user_login(self):
        """Test user login endpoint"""
        # Create user first
        User.objects.create_user(**self.user_data)
        
        response = self.client.post('/api/auth/login/login/', {
            'username': self.user_data['username'],
            'password': self.user_data['password'],
        })
        self.assertEqual(response.status_code, 200)
        self.assertIn('token', response.json())


class ProductTests(TestCase):
    def setUp(self):
        self.company = Company.objects.create(
            name='Test Company',
            company_type='charmcaster',
            description='Test',
            email='test@test.com',
        )
        self.product = Product.objects.create(
            company=self.company,
            name='Test Product',
            category='led_panel',
            description='Test product',
            price=5000,
            stock=10,
        )

    def test_get_products(self):
        """Test getting products list"""
        response = self.client.get('/api/products/')
        self.assertEqual(response.status_code, 200)

    def test_get_product_detail(self):
        """Test getting product detail"""
        response = self.client.get(f'/api/products/{self.product.id}/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['name'], 'Test Product')
