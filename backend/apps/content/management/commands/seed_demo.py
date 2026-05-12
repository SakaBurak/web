"""Seed the database with realistic KaleSec demo content (TR + EN)."""
from __future__ import annotations

from django.core.management.base import BaseCommand
from django.utils import timezone

from apps.blog.models import Category, Post, Tag
from apps.careers.models import Job
from apps.content.models import Service, Solution
from apps.team.models import Member


class Command(BaseCommand):
    help = "Populate KaleSec with sample content (Solutions, Services, Blog, Team, Jobs)."

    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE("Seeding KaleSec demo data..."))

        self._seed_solutions()
        self._seed_services()
        self._seed_team()
        self._seed_blog()
        self._seed_jobs()

        self.stdout.write(self.style.SUCCESS("Done."))

    def _seed_solutions(self):
        data = [
            {
                "slug": "blockchain-guvenligi",
                "category": "blockchain",
                "icon": "link",
                "accent_color": "silver",
                "order": 1,
                "title_tr": "Blockchain Güvenliği",
                "title_en": "Blockchain Security",
                "summary_tr": "Akıllı sözleşme denetimi, kriptografik mimari ve Web3 altyapısı için uçtan uca güvenlik.",
                "summary_en": "End-to-end security for smart contracts, cryptographic architecture and Web3 infrastructure.",
                "body_tr": (
                    "Akıllı sözleşme denetimi, formal verification, cüzdan güvenliği ve "
                    "tokenomics risk analizi. Solidity, Rust ve Move dillerinde derin uzmanlık."
                ),
                "body_en": (
                    "Smart contract audits, formal verification, wallet security and "
                    "tokenomics risk analysis. Deep expertise across Solidity, Rust and Move."
                ),
            },
            {
                "slug": "ai-guvenligi",
                "category": "ai",
                "icon": "brain",
                "accent_color": "blue",
                "order": 2,
                "title_tr": "AI Güvenliği",
                "title_en": "AI Security",
                "summary_tr": "Üretken yapay zeka modellerini saldırılara, veri sızıntısına ve manipülasyona karşı sertleştirir.",
                "summary_en": "Hardens generative AI models against adversarial attacks, data leakage and manipulation.",
                "body_tr": (
                    "Red-team simülasyonları, prompt injection testleri, model çıkarma "
                    "saldırılarına karşı koruma ve gizlilik koruyan ML denetimleri."
                ),
                "body_en": (
                    "Red-team simulations, prompt injection testing, defenses against model "
                    "extraction attacks and privacy-preserving ML audits."
                ),
            },
            {
                "slug": "savunma-sistemleri",
                "category": "defense",
                "icon": "shield",
                "accent_color": "steel",
                "order": 3,
                "title_tr": "Savunma Sistemleri",
                "title_en": "Defense Systems",
                "summary_tr": "Kritik altyapı, gömülü sistemler ve milli savunma platformları için sertifikalı siber koruma.",
                "summary_en": "Certified cyber-protection for critical infrastructure, embedded systems and national defense platforms.",
                "body_tr": (
                    "OT/ICS güvenliği, SCADA sertleştirme, gömülü cihaz tersine mühendisliği "
                    "ve TS 13298 / NATO standartlarında uyum süreçleri."
                ),
                "body_en": (
                    "OT/ICS security, SCADA hardening, embedded device reverse engineering "
                    "and compliance under TS 13298 / NATO standards."
                ),
            },
        ]
        for item in data:
            Solution.objects.update_or_create(slug=item["slug"], defaults=item)

    def _seed_services(self):
        blockchain = Solution.objects.get(slug="blockchain-guvenligi")
        ai = Solution.objects.get(slug="ai-guvenligi")
        defense = Solution.objects.get(slug="savunma-sistemleri")

        data = [
            {
                "slug": "akilli-sozlesme-denetimi",
                "solution": blockchain,
                "icon": "file-search",
                "order": 1,
                "title_tr": "Akıllı Sözleşme Denetimi",
                "title_en": "Smart Contract Audit",
                "summary_tr": "Solidity, Rust ve Move kontratlarınız için manuel + statik analiz tabanlı denetim.",
                "summary_en": "Manual + static-analysis audits for your Solidity, Rust and Move contracts.",
            },
            {
                "slug": "ai-red-teaming",
                "solution": ai,
                "icon": "target",
                "order": 2,
                "title_tr": "AI Red Teaming",
                "title_en": "AI Red Teaming",
                "summary_tr": "Saldırgan yapay zeka simülasyonu ile model güvenlik açıklarını tespit eder ve raporlar.",
                "summary_en": "Adversarial AI simulations that surface and report model vulnerabilities.",
            },
            {
                "slug": "ot-ics-sertlestirme",
                "solution": defense,
                "icon": "factory",
                "order": 3,
                "title_tr": "OT/ICS Sertleştirme",
                "title_en": "OT/ICS Hardening",
                "summary_tr": "Endüstriyel kontrol sistemleri için segmentasyon, izleme ve olay müdahale çerçevesi.",
                "summary_en": "Segmentation, monitoring and incident-response framework for industrial control systems.",
            },
            {
                "slug": "sizma-testi",
                "solution": None,
                "icon": "shield-check",
                "order": 4,
                "title_tr": "Sızma Testi",
                "title_en": "Penetration Testing",
                "summary_tr": "Web, mobil ve API uygulamaları için OWASP/PTES uyumlu derin sızma testleri.",
                "summary_en": "OWASP/PTES-aligned deep penetration tests for web, mobile and API applications.",
            },
        ]
        for item in data:
            Service.objects.update_or_create(slug=item["slug"], defaults=item)

    def _seed_team(self):
        data = [
            {
                "name": "Aylin Demir",
                "order": 1,
                "linkedin": "https://linkedin.com/in/example",
                "role_tr": "Kurucu & CEO",
                "role_en": "Founder & CEO",
                "bio_tr": "20 yıl savunma sanayi ve kriptografi deneyimi. Eski TÜBİTAK BİLGEM araştırmacısı.",
                "bio_en": "20 years in defense and cryptography. Former TÜBİTAK BİLGEM researcher.",
            },
            {
                "name": "Mert Kaya",
                "order": 2,
                "linkedin": "https://linkedin.com/in/example",
                "role_tr": "CTO — Blockchain",
                "role_en": "CTO — Blockchain",
                "bio_tr": "L1 protokol araştırmacısı; Cosmos ve Substrate ekosistemlerinde core katkıda bulunan.",
                "bio_en": "L1 protocol researcher; core contributor across Cosmos and Substrate ecosystems.",
            },
            {
                "name": "Ece Yılmaz",
                "order": 3,
                "linkedin": "https://linkedin.com/in/example",
                "role_tr": "AI Güvenlik Lideri",
                "role_en": "Head of AI Security",
                "bio_tr": "Adversarial ML alanında doktora; çoklu CVE ile NIST kataloğuna katkıda bulundu.",
                "bio_en": "PhD in adversarial ML; multiple CVEs contributed to the NIST catalog.",
            },
            {
                "name": "Selim Aksoy",
                "order": 4,
                "linkedin": "https://linkedin.com/in/example",
                "role_tr": "Kıdemli Pen-Test Uzmanı",
                "role_en": "Senior Penetration Tester",
                "bio_tr": "OSCP, OSEP, CRTO sertifikalı; kritik altyapı kırmızı takım görevleri yürütür.",
                "bio_en": "OSCP, OSEP, CRTO certified; leads red-team engagements on critical infrastructure.",
            },
        ]
        for item in data:
            Member.objects.update_or_create(name=item["name"], defaults=item)

    def _seed_blog(self):
        cat_data = [
            {"slug": "blockchain", "name_tr": "Blockchain", "name_en": "Blockchain"},
            {"slug": "ai-guvenlik", "name_tr": "AI Güvenliği", "name_en": "AI Security"},
            {"slug": "savunma", "name_tr": "Savunma", "name_en": "Defense"},
        ]
        for item in cat_data:
            Category.objects.update_or_create(slug=item["slug"], defaults=item)

        blockchain = Category.objects.get(slug="blockchain")
        ai = Category.objects.get(slug="ai-guvenlik")
        defense = Category.objects.get(slug="savunma")

        for slug, name_tr, name_en in [
            ("audit", "Denetim", "Audit"),
            ("red-team", "Kırmızı Takım", "Red Team"),
            ("kriptografi", "Kriptografi", "Cryptography"),
        ]:
            Tag.objects.update_or_create(
                slug=slug, defaults={"name_tr": name_tr, "name_en": name_en}
            )

        posts = [
            {
                "slug": "akilli-sozlesme-denetiminde-2026-trendleri",
                "category": blockchain,
                "reading_minutes": 6,
                "title_tr": "Akıllı Sözleşme Denetiminde 2026 Trendleri",
                "title_en": "2026 Trends in Smart Contract Auditing",
                "excerpt_tr": "Formal verification, MEV koruması ve cross-chain saldırı yüzeyleri.",
                "excerpt_en": "Formal verification, MEV protection and cross-chain attack surfaces.",
                "body_tr": (
                    "2026 yılında akıllı sözleşme güvenliği, manuel review'in ötesine geçerek "
                    "formal verification ve sürekli izleme ile bütünleşik bir disipline dönüşüyor. "
                    "Bu yazıda KaleSec ekibi olarak gözlemlediğimiz üç ana eğilimi paylaşıyoruz."
                ),
                "body_en": (
                    "In 2026 smart contract security is graduating from manual reviews into an "
                    "integrated discipline anchored on formal verification and continuous monitoring. "
                    "This post outlines the three trends our KaleSec team has been tracking."
                ),
            },
            {
                "slug": "uretken-yapay-zekayi-prompt-injectiona-karsi-sertlestirmek",
                "category": ai,
                "reading_minutes": 5,
                "title_tr": "Üretken Yapay Zekayı Prompt Injection'a Karşı Sertleştirmek",
                "title_en": "Hardening Generative AI Against Prompt Injection",
                "excerpt_tr": "Sistem prompt'u sızıntıları, dolaylı injection ve savunma katmanları.",
                "excerpt_en": "System prompt leaks, indirect injection and layered defenses.",
                "body_tr": (
                    "LLM tabanlı uygulamaların hızla yayılmasıyla beraber prompt injection, "
                    "OWASP LLM Top 10 listesinin başında yer almaya devam ediyor. KaleSec'in "
                    "sahadan derlediği savunma stratejilerini bu yazıda derleyeyazıyoruz."
                ),
                "body_en": (
                    "As LLM-powered applications proliferate, prompt injection retains its top "
                    "spot on the OWASP LLM Top 10. We compile the defense strategies KaleSec has "
                    "battle-tested in production."
                ),
            },
            {
                "slug": "kritik-altyapida-ot-ics-sertlestirme-rehberi",
                "category": defense,
                "reading_minutes": 8,
                "title_tr": "Kritik Altyapıda OT/ICS Sertleştirme Rehberi",
                "title_en": "A Field Guide to OT/ICS Hardening for Critical Infrastructure",
                "excerpt_tr": "Purdue model, segmentasyon ve olay müdahale playbook'ları.",
                "excerpt_en": "The Purdue model, segmentation, and incident response playbooks.",
                "body_tr": (
                    "Enerji, su ve ulaşım gibi kritik altyapılarda OT/ICS güvenliği milli "
                    "güvenlik meselesidir. Bu rehberde sahadan örneklerle sertleştirme adımlarını "
                    "ele alıyoruz."
                ),
                "body_en": (
                    "OT/ICS security in critical infrastructures like energy, water and transport "
                    "is a matter of national defense. We walk through hardening steps with "
                    "real-world examples."
                ),
            },
        ]
        for item in posts:
            Post.objects.update_or_create(
                slug=item["slug"],
                defaults={**item, "published_at": timezone.now(), "is_published": True},
            )

    def _seed_jobs(self):
        jobs = [
            {
                "slug": "kidemli-blockchain-guvenlik-muhendisi",
                "department_tr": "Mühendislik",
                "department_en": "Engineering",
                "location_tr": "İstanbul, Türkiye",
                "location_en": "Istanbul, Türkiye",
                "location_type": "hybrid",
                "employment_type": "full_time",
                "is_open": True,
                "order": 1,
                "title_tr": "Kıdemli Blockchain Güvenlik Mühendisi",
                "title_en": "Senior Blockchain Security Engineer",
                "description_tr": (
                    "Solidity ve Rust tabanlı kontratları denetlemek, kriptografik mimarileri "
                    "tasarlamak ve müşteri ekiplerine danışmanlık yapmak için ekibimize katıl."
                ),
                "description_en": (
                    "Audit Solidity and Rust contracts, architect cryptographic systems, and "
                    "consult with customer teams as part of our security squad."
                ),
                "requirements_tr": (
                    "- 4+ yıl smart contract denetim deneyimi\n"
                    "- Foundry / Hardhat / Anchor üzerinde uzmanlık\n"
                    "- ECDSA, EVM iç yapısı ve MEV konularına hâkimiyet"
                ),
                "requirements_en": (
                    "- 4+ years of smart contract audit experience\n"
                    "- Mastery of Foundry / Hardhat / Anchor\n"
                    "- Strong grasp of ECDSA, EVM internals and MEV"
                ),
            },
            {
                "slug": "ai-red-team-uzmani",
                "department_tr": "Güvenlik Araştırmaları",
                "department_en": "Security Research",
                "location_tr": "Uzaktan",
                "location_en": "Remote",
                "location_type": "remote",
                "employment_type": "full_time",
                "is_open": True,
                "order": 2,
                "title_tr": "AI Red Team Uzmanı",
                "title_en": "AI Red Team Specialist",
                "description_tr": (
                    "LLM ve klasik ML modellerine yönelik adversarial saldırıları araştır, "
                    "müşteri sistemlerinde red-team operasyonları yürüt."
                ),
                "description_en": (
                    "Research adversarial attacks against LLMs and classical ML models, and "
                    "lead red-team operations on customer systems."
                ),
                "requirements_tr": (
                    "- ML/AI alanında 3+ yıl güvenlik tecrübesi\n"
                    "- Python ve PyTorch bilgisi\n"
                    "- OWASP LLM Top 10 ile pratik tecrübe"
                ),
                "requirements_en": (
                    "- 3+ years of ML/AI security experience\n"
                    "- Strong Python and PyTorch skills\n"
                    "- Hands-on knowledge of OWASP LLM Top 10"
                ),
            },
        ]
        for item in jobs:
            Job.objects.update_or_create(slug=item["slug"], defaults=item)
