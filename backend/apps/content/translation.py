from modeltranslation.translator import TranslationOptions, register

from .models import Service, Solution


@register(Solution)
class SolutionTR(TranslationOptions):
    fields = ("title", "summary", "body")


@register(Service)
class ServiceTR(TranslationOptions):
    fields = ("title", "summary", "body")
