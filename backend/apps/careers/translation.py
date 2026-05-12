from modeltranslation.translator import TranslationOptions, register

from .models import Job


@register(Job)
class JobTR(TranslationOptions):
    fields = ("title", "department", "location", "description", "requirements", "nice_to_have")
