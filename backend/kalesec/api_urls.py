"""KaleSec API v1 URL routing."""
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from apps.blog.views import PostViewSet
from apps.careers.views import JobApplicationCreateView, JobViewSet
from apps.contact.views import ContactSubmitView
from apps.content.views import ServiceViewSet, SolutionViewSet
from apps.demo.views import DemoRequestSubmitView
from apps.team.views import MemberViewSet

router = DefaultRouter()
router.register("solutions", SolutionViewSet, basename="solution")
router.register("services", ServiceViewSet, basename="service")
router.register("team", MemberViewSet, basename="team")
router.register("blog", PostViewSet, basename="blog")
router.register("careers", JobViewSet, basename="careers")

urlpatterns = [
    path("", include(router.urls)),
    path("careers/<slug:slug>/apply/", JobApplicationCreateView.as_view(), name="job-apply"),
    path("contact/", ContactSubmitView.as_view(), name="contact-submit"),
    path("demo/", DemoRequestSubmitView.as_view(), name="demo-submit"),
]
