from apps.content.views import LanguageAwareViewSet

from .models import Member
from .serializers import MemberSerializer


class MemberViewSet(LanguageAwareViewSet):
    queryset = Member.objects.filter(is_active=True)
    serializer_class = MemberSerializer
    pagination_class = None
