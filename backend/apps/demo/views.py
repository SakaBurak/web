from rest_framework import generics, status
from rest_framework.response import Response

from core.email import confirm_to_user, notify_admin

from .models import Request
from .serializers import DemoRequestSubmitSerializer


class DemoRequestSubmitView(generics.CreateAPIView):
    serializer_class = DemoRequestSubmitSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        demo: Request = serializer.save()

        notify_admin(
            subject=f"Yeni demo talebi — {demo.company}",
            text_body=(
                f"Şirket: {demo.company}\n"
                f"İlgili: {demo.contact_name} ({demo.role})\n"
                f"E-posta: {demo.email}\n"
                f"Telefon: {demo.phone}\n"
                f"Sektör: {demo.get_sector_display()}\n"
                f"Proje büyüklüğü: {demo.get_project_size_display()}\n"
                f"İlgi alanı: {demo.get_interest_display()}\n\n"
                f"Brief:\n{demo.brief}\n"
            ),
        )

        confirm_to_user(
            to_email=demo.email,
            subject="KaleSec — Demo talebiniz alındı",
            text_body=(
                f"Merhaba {demo.contact_name},\n\n"
                f"{demo.company} adına gönderdiğiniz demo talebini aldık. "
                "Çözüm danışmanlarımız 1 iş günü içinde size dönüş yapacaktır.\n\n"
                "Secure Today. Defend Tomorrow.\n— KaleSec Ekibi"
            ),
        )

        return Response(serializer.data, status=status.HTTP_201_CREATED)
