from rest_framework import generics, status
from rest_framework.response import Response

from core.email import confirm_to_user, notify_admin

from .models import Message
from .serializers import ContactSubmitSerializer


class ContactSubmitView(generics.CreateAPIView):
    serializer_class = ContactSubmitSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        message: Message = serializer.save()

        notify_admin(
            subject=f"Yeni iletişim mesajı — {message.subject}",
            text_body=(
                f"Ad Soyad: {message.full_name}\n"
                f"E-posta: {message.email}\n"
                f"Telefon: {message.phone}\n"
                f"Şirket: {message.company}\n\n"
                f"Konu: {message.subject}\n\n"
                f"{message.body}\n"
            ),
        )

        confirm_to_user(
            to_email=message.email,
            subject="KaleSec — Mesajınızı aldık",
            text_body=(
                f"Merhaba {message.full_name},\n\n"
                "KaleSec'e ulaştığınız için teşekkür ederiz. Ekibimiz mesajınızı "
                "inceleyip 24 saat içinde size geri dönecektir.\n\n"
                "Secure Today. Defend Tomorrow.\n— KaleSec Ekibi"
            ),
        )

        return Response(serializer.data, status=status.HTTP_201_CREATED)
