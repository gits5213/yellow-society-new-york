#!/usr/bin/env python3
"""Write reviewed structured content and migration reports.

Names, offices, and dates come from public pages and printed posters on
https://yellowsocietynewyork.org/. This script does not invent records.
"""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src" / "data"
UPLOAD = "https://yellowsocietynewyork.org/wp-content/uploads"

def L(en: str, bn: str) -> dict:
    return {"en": en, "bn": bn}

def write(name: str, payload) -> None:
    DATA.mkdir(parents=True, exist_ok=True)
    (DATA / name).write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

def member(reg: str, name: str, photo: str, source_path: str, notes: list[str] | None = None) -> dict:
    return {
        "id": f"reg-{reg}",
        "registrationNumber": reg,
        "name": name,
        "photo": f"/images/members/{Path(photo).stem}.webp",
        "sourceUrl": f"{UPLOAD}/{source_path}",
        "notes": notes or [],
    }

members = [
    member("001", "Shah Alam", "SHAH-ALAM-1.jpg", "2025/11/SHAH-ALAM-1.jpg"),
    member("007", "Talukder S. Ahmed Sanu", "TALUKDER-S-AHMED-SANU.jpg", "2026/05/TALUKDER-S-AHMED-SANU.jpg"),
    member("008", "Anwar Hossain Lipu", "ANWAR-HOSSAIN-LIPU.jpg", "2026/05/ANWAR-HOSSAIN-LIPU.jpg"),
    member("017", "Zahidul Islam Zahid", "ZAHIDUL-ISLAM-ZAHID-1.jpg", "2025/11/ZAHIDUL-ISLAM-ZAHID-1.jpg"),
    member("020", "Md. Mamun Khan", "REG-020-MD-MAMUN-KHAN.jpg", "2026/05/REG-020-MD-MAMUN-KHAN.jpg"),
    member("022", "Mohammed Islam Zahir", "MOHAMMED-ISLAM-ZAHIR-1.jpg", "2025/11/MOHAMMED-ISLAM-ZAHIR-1.jpg"),
    member("043", "Mohammed Hossain Farid", "MOHAMMED-HOSSAIN-FARID-043.jpg", "2026/04/MOHAMMED-HOSSAIN-FARID-043.jpg"),
    member("047", "Mohammad Abdul Awal Bhuiyan", "MOHAMMAD-ABDUL-AWAL-BHUIYAN-1.jpg", "2025/11/MOHAMMAD-ABDUL-AWAL-BHUIYAN-1.jpg"),
    member("077", "Shahidullah Khan Manik", "SHAHIDULLAH-KHAN-MANIK-2.jpg", "2025/11/SHAHIDULLAH-KHAN-MANIK-2.jpg"),
    member("108", "Salman Zahid Jewel", "SALMAN-ZAHID-JEWEL-1.jpg", "2025/11/SALMAN-ZAHID-JEWEL-1.jpg"),
    member("133", "Md. Rashid Mamun", "MD-RASHID-MAMUN-2.jpg", "2025/11/MD-RASHID-MAMUN-2.jpg"),
    member("140", "Ali Akkas", "ALI-AKKAS-1.jpg", "2025/11/ALI-AKKAS-1.jpg"),
    member("248", "Sheikh Elias Habib", "SHEIKH-ELIAS-HABIB-1.jpg", "2025/11/SHEIKH-ELIAS-HABIB-1.jpg"),
    member("340", "Fiaz Khan", "REG-340-FIAZ-KHAN.jpg", "2026/06/REG-340-FIAZ-KHAN.jpg"),
    member("358", "Robin Khan Majlish", "ROBIN-KHAN-MAJLASH.jpg", "2025/11/ROBIN-KHAN-MAJLASH.jpg", [
        "The All Members page alternative text spells the surname Majlash. The former presidents poster spells it Majlish."
    ]),
    member("382", "Masud Chowdhury", "MASUD-CHOWDHURY-1.jpg", "2025/11/MASUD-CHOWDHURY-1.jpg"),
    member("388", "Mohammed Hossain Ahmed Bhuiyan", "MOHAMMED-HOSSAIN-AHMED-BHUIYAN.jpg", "2026/04/MOHAMMED-HOSSAIN-AHMED-BHUIYAN.jpg"),
    member("445", "Abid Chowdhury Akash", "ABID-CHOWDHURY-AKASH.jpg", "2025/11/ABID-CHOWDHURY-AKASH.jpg"),
    member("453", "Morshid Khan Shiblee", "MORSHID-KHAN-SHIBLEE2-copy.jpg", "2025/11/MORSHID-KHAN-SHIBLEE2-copy.jpg"),
    member("466", "Abwabul Chowdhury (Arbab)", "ABWABUL-CHOWDHURY-ARBAB.jpg", "2025/11/ABWABUL-CHOWDHURY-ARBAB.jpg"),
    member("484", "Md. Abdus Salam", "MD-ABDUS-SALAM-1.jpg", "2025/11/MD-ABDUS-SALAM-1.jpg"),
    member("523", "Akhlaqur Rahman Apon", "AKHLAQUR-RAHMAN-APON-1.jpg", "2025/11/AKHLAQUR-RAHMAN-APON-1.jpg"),
    member("541", "Golam Mohiuddin", "GOLAM-MOHIUDDIN-1.jpg", "2025/11/GOLAM-MOHIUDDIN-1.jpg"),
    member("553", "Altaf Hossain", "ALTAF-HOSSAIN-1.jpg", "2025/11/ALTAF-HOSSAIN-1.jpg"),
    member("576", "Sudeb Chandra Halder", "SUDEB-CHANDRA-HALDER.jpg", "2025/11/SUDEB-CHANDRA-HALDER.jpg"),
    member("697", "Lutfor Rahman", "LUTFOR-RAHMAN-697.jpg", "2026/04/LUTFOR-RAHMAN-697.jpg", [
        "The All Members page prints Lutfor Rahman. The former presidents poster prints Lutfor Rahman Tarafder. The records are not merged."
    ]),
    member("665", "Shahedul Haque Rowshan", "SHAHEDUL-HAQUE-ROWSHAN.jpg", "2025/11/SHAHEDUL-HAQUE-ROWSHAN.jpg"),
    member("675", "Mohammad Siddiqur Rahman", "MOHAMMAD-SIDDIQUR-RAHMAN.jpg", "2025/11/MOHAMMAD-SIDDIQUR-RAHMAN.jpg"),
    member("678", "A.K.M. Abu Hanif", "reg-687-akm-abu-hanif.jpg", "2026/05/reg-687-akm-abu-hanif.jpg", [
        "The visible label on the All Members page is REG 678. The image file name and alternative text say reg 687 and A.K.M. Abu Hanif. Both facts are kept for organizational review."
    ]),
    member("690", "Kabir Humayun", "KABIR-HUMAYUN.jpg", "2026/04/KABIR-HUMAYUN.jpg"),
    member("739", "Shamim Gafur", "SHAMIM-GAFUR.jpg", "2025/11/SHAMIM-GAFUR.jpg"),
    member("740", "Shaikh Sakender Ali", "SHAIKH-SAKENDER-ALI.jpg", "2025/11/SHAIKH-SAKENDER-ALI.jpg"),
    member("756", "Mohammed Masud Rana", "MOHAMMED-MASUD-RANA-1.jpg", "2025/11/MOHAMMED-MASUD-RANA-1.jpg"),
    member("769", "Md. Arif Hossain", "MD-ARIF-HOSSAIN-769.jpg", "2026/04/MD-ARIF-HOSSAIN-769.jpg"),
    member("788", "Moinuddin", "MOINUDDIN-788.jpg", "2026/04/MOINUDDIN-788.jpg", [
        "Only the single name Moinuddin was published with this photograph."
    ]),
    member("794", "Siraj Uddin Mazumder", "Siraj-Uddin-Mazumder-.jpg", "2026/04/Siraj-Uddin-Mazumder-.jpg"),
    member("798", "Mohammed Moniruzzaman", "MOHAMMED-MONIRUZZAMAN.jpg", "2025/11/MOHAMMED-MONIRUZZAMAN.jpg"),
    member("800", "Md. Shamim Chowdhury", "MD-SHAMIM-CHOWDHURY.jpg", "2025/11/MD-SHAMIM-CHOWDHURY.jpg"),
    member("803", "Md. Hasham Ali", "MD-HASHAM-ALI.jpg", "2025/11/MD-HASHAM-ALI.jpg"),
    member("805", "Mohammed M. Mazumder", "mohammed-m-mazumder.jpg", "2025/11/mohammed-m-mazumder.jpg"),
    member("811", "Md. Al Mominur Rashid", "MD-AL-MOMINUR-RASHID.jpg", "2025/11/MD-AL-MOMINUR-RASHID.jpg"),
    member("813", "Md. Nizar Hossain", "REG-813-MD-NIZAR-HOSSAIN.jpg", "2026/05/REG-813-MD-NIZAR-HOSSAIN.jpg"),
    member("819", "Habibur Rahman Tuhin", "HABIBUR-RAHMAN-TUHIN.jpg", "2025/11/HABIBUR-RAHMAN-TUHIN.jpg"),
    member("821", "Saifullah Al Sumon Bhuiyan", "SAIFULLAH-AL-SUMON-bHUIYAN-1.jpg", "2025/11/SAIFULLAH-AL-SUMON-bHUIYAN-1.jpg"),
    member("822", "Md. Asaduzzaman", "MD-ASADUZZAMAN.jpg", "2025/11/MD-ASADUZZAMAN.jpg"),
    member("828", "Mosharaf Hossain", "MOSHARAF-HOSSAIN-828.jpg", "2026/04/MOSHARAF-HOSSAIN-828.jpg"),
    member("830", "Mohammad Mobarak", "REG-830-MOHAMMAD-MOBARAK.jpg", "2026/05/REG-830-MOHAMMAD-MOBARAK.jpg"),
    member("834", "Md. Iqbal Hossain Chowdhury", "REG-834-MD-IQBAL-HOSSAIN-CHOWDHURY-1.jpg", "2026/05/REG-834-MD-IQBAL-HOSSAIN-CHOWDHURY-1.jpg", [
        "The All Members page showed this registration number twice with two copies of the same photograph. One record is published here."
    ]),
    member("835", "Mohammad Mashiur Rahman", "Mohammad-Mashiur-Rahman.jpg", "2026/04/Mohammad-Mashiur-Rahman.jpg"),
    member("836", "Md. Ziaur Rahman", "MD-ZIAUR-RAHMAN.jpg", "2025/11/MD-ZIAUR-RAHMAN.jpg"),
    member("846", "Md. Al Aminur Rashid", "md-al-aminur-rashid.jpg", "2025/11/md-al-aminur-rashid.jpg"),
    member("861", "Md. Rafiqul Islam", "MD-RAFIQUL-ISLAM-861.jpg", "2026/04/MD-RAFIQUL-ISLAM-861.jpg", [
        "A second published member has the same name with registration number 887."
    ]),
    member("863", "Md. Mizanur Rahman", "MD-MIZANUR-RAHMAN-863.jpg", "2026/04/MD-MIZANUR-RAHMAN-863.jpg"),
    member("886", "Dalaour Hossen", "DALAOUR-HOSSEN-886.jpg", "2026/04/DALAOUR-HOSSEN-886.jpg", [
        "The spelling Dalaour Hossen is the spelling published with the photograph."
    ]),
    member("887", "Md. Rafiqul Islam", "MD-RAFIQUL-ISLAM-887.jpg", "2026/04/MD-RAFIQUL-ISLAM-887.jpg", [
        "A second published member has the same name with registration number 861."
    ]),
]
members.sort(key=lambda item: int(item["registrationNumber"]))

def seat(id_, en, bn, name, photo, member_id, notes, folder="committee/2026"):
    return {
        "id": id_,
        "role": L(en, bn),
        "name": name,
        "photo": f"/images/{folder}/{Path(photo).stem}.webp",
        "memberId": member_id,
        "notes": notes,
    }

committees = {
    "committees": [
        {
            "id": "executive-2026",
            "year": 2026,
            "title": L("Executive Committee 2026", "নির্বাহী কমিটি ২০২৬"),
            "summary": L(
                "Offices and names are taken from the poster titled Executive Committee 2026 published on the legacy website.",
                "পদ ও নাম লিগ্যাসি ওয়েবসাইটে প্রকাশিত “Executive Committee 2026” পোস্টার থেকে নেওয়া হয়েছে। বাংলা অনুবাদ যাচাই প্রয়োজন।",
            ),
            "sourceUrl": f"{UPLOAD}/2026/11/for-presentation.png",
            "poster": "/images/committee/for-presentation.webp",
            "members": [
                seat("ec26-president", "President", "সভাপতি", "Masud Chowdhury", "MASUD-COWDHURY.png", "reg-382", []),
                seat("ec26-vp", "Vice President", "সহ-সভাপতি", "Md. Mamun Khan", "MD-MAMUN-KHAN.png", "reg-020", []),
                seat("ec26-gs", "General Secretary", "সাধারণ সম্পাদক", "Shahedul Haque (Rowshan)", "SHAHEDUL-HQAUE-ROWSHAN.png", "reg-665", [
                    "The poster prints Shahedul Haque (Rowshan). The member directory prints Shahedul Haque Rowshan."
                ]),
                seat("ec26-js", "Joint Secretary", "যুগ্ম সম্পাদক", "Md. Hasham Ali", "MD-HASHAM-ALI.png", "reg-803", []),
                seat("ec26-org", "Organizing Secretary", "সাংগঠনিক সম্পাদক", "Saifullah A. Bhuiyan", "SAIFULLAH-AL-SUMON-BHUIYAN.png", "reg-821", [
                    "The poster shortens the name to Saifullah A. Bhuiyan. The member directory prints Saifullah Al Sumon Bhuiyan."
                ]),
                seat("ec26-treasurer", "Treasurer", "কোষাধ্যক্ষ", "Md. Al Mominur Rashid", "MD-AL-MOMNUR-RASHID.png", "reg-811", [
                    "Spelling follows the published file name and member directory: Mominur."
                ]),
                seat("ec26-jt", "Joint Treasurer", "যুগ্ম কোষাধ্যক্ষ", "Shaikh Sakender Ali", "SHAIKH-SAKENDER-ALI.png", "reg-740", []),
                seat("ec26-pub", "Publicity Secretary", "প্রচার সম্পাদক", "Md. Nizar Hossain", "MD-NIZAR-HOSSAIN.png", "reg-813", []),
                seat("ec26-culture", "Cultural Secretary", "সাংস্কৃতিক সম্পাদক", "Md. Arif Hossain", "MD-ARIF-HOSSAIN.png", "reg-769", []),
                seat("ec26-sports", "Sports Secretary", "ক্রীড়া সম্পাদক", "Md. Iqbal Hossain Chowdhury", "MD-IQBAL-HOSSAIN-CHOWDHURY.png", "reg-834", [
                    "The portrait file includes Chowdhury. The poster line is shortened to Md. Iqbal Hossain."
                ]),
                seat("ec26-office", "Office Secretary", "অফিস সম্পাদক", "Mohammad Mobarak", "MOHAMMAD-MOBARAK.png", "reg-830", []),
                seat("ec26-ex-arbab", "Executive Member", "কার্যনির্বাহী সদস্য", "Abwabul Chowdhury (Arbab)", "ABWABUL-CHOWDHURY-ARBAB.png", "reg-466", []),
                seat("ec26-ex-siddiqur", "Executive Member", "কার্যনির্বাহী সদস্য", "Md. Siddiqur Rahman", "MD-SIDDIQUR-RAHMAN.png", "reg-675", []),
                seat("ec26-ex-farid", "Executive Member", "কার্যনির্বাহী সদস্য", "Mohammad Hossain (Farid)", "MOHAMMED-HOSSAIN-FARID.png", "reg-043", [
                    "The poster prints Mohammad Hossain (Farid). The member directory prints Mohammed Hossain Farid."
                ]),
                seat("ec26-ex-zahir", "Executive Member", "কার্যনির্বাহী সদস্য", "Md. Zahir Uddin", "MD-ZAHIR-UDDIN.png", None, [
                    "A registration number was not printed beside this name on the public All Members page."
                ]),
            ],
        },
        {
            "id": "earlier-photo-labels",
            "year": None,
            "title": L(
                "Earlier committee photographs",
                "আগের কমিটির আলোকচিত্র",
            ),
            "summary": L(
                "These role labels come from photographs on the legacy Members page. The files are dated November 2025. The page did not print a term year. Several offices differ from the 2026 poster, so this set is kept separate.",
                "এই পদবি লিগ্যাসি Members পাতার আলোকচিত্রের লেবেল থেকে নেওয়া। ফাইলের তারিখ নভেম্বর ২০২৫। পাতায় মেয়াদের বছর ছাপা হয়নি। কয়েকটি পদ ২০২৬ পোস্টার থেকে আলাদা, তাই এই তালিকা আলাদা রাখা হয়েছে।",
            ),
            "sourceUrl": "https://yellowsocietynewyork.org/members/",
            "poster": None,
            "members": [
                seat("earlier-president", "President", "সভাপতি", "Masud Chowdhury", "President-masud.jpg", "reg-382", ["Photo label: president masud."], "committee"),
                seat("earlier-vp", "Vice President", "সহ-সভাপতি", "Shamim Gafur", "Vice-President-gafur.jpg", "reg-739", ["Photo label: vice president gafur."], "committee"),
                seat("earlier-gs", "General Secretary", "সাধারণ সম্পাদক", "Shahedul Haque Rowshan", "General-Sec-rowshan.jpg", "reg-665", ["Photo label: general sec rowshan."], "committee"),
                seat("earlier-js", "Joint Secretary", "যুগ্ম সম্পাদক", "Sudeb Chandra Halder", "Joint-Secretary-Sudeb.jpg", "reg-576", ["Photo label: joint secretary sudeb."], "committee"),
                seat("earlier-org", "Organizing Secretary", "সাংগঠনিক সম্পাদক", "Md. Hasham Ali", "Organizing-Sec-hashim.jpg", "reg-803", ["Photo label spells the name hashim."], "committee"),
                seat("earlier-treasurer", "Treasurer", "কোষাধ্যক্ষ", "Rashid", "Treasurer-rashid-1.jpg", None, [
                    "The photograph is labeled treasurer rashid. More than one published member uses the name Rashid, so a registration number is not assigned."
                ], "committee"),
                seat("earlier-jt", "Joint Treasurer", "যুগ্ম কোষাধ্যক্ষ", "Shaikh Sakender Ali", "Joint-Treasurer-Sekender.jpg", "reg-740", ["Photo label: joint treasurer sekender."], "committee"),
                seat("earlier-pub", "Publicity Secretary", "প্রচার সম্পাদক", "Name not printed", "Publicity-Secretary.jpg", None, ["The legacy photograph has no personal name."], "committee"),
                seat("earlier-culture", "Cultural Secretary", "সাংস্কৃতিক সম্পাদক", "Mohammed Moniruzzaman", "Cultural-Secretary-monirruzmaan.jpg", "reg-798", ["Photo label: cultural secretary monirruzmaan."], "committee"),
                seat("earlier-sports", "Sports Secretary", "ক্রীড়া সম্পাদক", "Shamim", "Sports-Secretary-shamim.jpg", None, [
                    "The label says shamim only. Both Shamim Gafur and Md. Shamim Chowdhury are published members, so a registration number is not assigned."
                ], "committee"),
                seat("earlier-office", "Office Secretary", "অফিস সম্পাদক", "Name not printed", "Office-Secretary.jpg", None, ["The legacy photograph has no personal name."], "committee"),
                seat("earlier-akash", "Committee photograph", "কমিটির আলোকচিত্র", "Abid Chowdhury Akash", "Akash.jpg", "reg-445", ["The file is labeled Akash. A position title was not printed."], "committee"),
                seat("earlier-siddik", "Executive Member", "কার্যনির্বাহী সদস্য", "Siddik", "Executive-Member-siddik.jpg", None, [
                    "The file is labeled siddik. It is not automatically treated as Md. Siddiqur Rahman."
                ], "committee"),
                seat("earlier-arbab", "Executive Member", "কার্যনির্বাহী সদস্য", "Abwabul Chowdhury (Arbab)", "Executive-Member-Arbab.jpg", "reg-466", ["Photo label: executive member arbab."], "committee"),
                seat("earlier-shiblee", "Executive Member", "কার্যনির্বাহী সদস্য", "Morshid Khan Shiblee", "Executive-Member-shiblee.jpg", "reg-453", ["Photo label: executive member shiblee."], "committee"),
            ],
        },
    ]
}

former_names = [
    ("shah-alam", "Shah Alam", "SHAH-ALAM.png", "reg-001", []),
    ("kh-iqbal", "K.H. Iqbal", "K.h.iqbal_.png", None, ["Published file title: K.h.iqbal. No registration number was printed on the All Members page."]),
    ("lutfor-rahman-tarafder", "Lutfor Rahman Tarafder", "LUTFOR-RAHMAN-TARAFDER.png", None, ["The poster prints Lutfor Rahman Tarafder. The member directory has Lutfor Rahman as registration 697. They are not merged automatically."]),
    ("talukder-sanu", "Talukder S. Ahmed Sanu", "TALUKDER-S-AHMED-SANU.png", "reg-007", []),
    ("awal-bhuiyan", "Mohammad Abdul Awal Bhuiyan", "MOHAMMAD-ABDUL-AWAL-BHUIYAN.png", "reg-047", []),
    ("shahidullah", "Shahidullah Khan Manik", "SHAHIDULLAH-KHAN-MANIK.png", "reg-077", []),
    ("bulu-miah", "Bulu Miah", "BULU-MIAH.png", None, ["No registration number was printed on the All Members page."]),
    ("robin", "Robin Khan Majlish", "ROBIN-KHAN-MAJLISH.png", "reg-358", []),
    ("rashid-mamun", "Md. Rashid Mamun", "MD-RASHID-MAMUN.png", "reg-133", []),
    ("golam", "Golam Mohiuddin", "GOLAM-MOHIUDDIN.png", "reg-541", []),
    ("apon", "Akhlaqur Rahman Apon", "AKHLAQUR-RAHMAN-APON.png", "reg-523", []),
    ("zahid", "Zahidul Islam Zahid", "ZAHIDUL-ISLAM-ZAHID.png", "reg-017", []),
    ("dalu", "Mohammad Reza Khan Dalu", "MOHAMMAD-REZA-KHAN-DALU.png", None, ["No registration number was printed on the All Members page."]),
    ("abdus-salam", "Md. Abdus Salam", "MD-ABDUS-SALAM.png", "reg-484", []),
    ("islam-zahir", "Mohammed Islam Zahir", "MOHAMMED-ISLAM-ZAHIR.png", "reg-022", []),
    ("ali-akkas", "Ali Akkas", "ALI-AKKAS.png", "reg-140", []),
    ("altaf", "Altaf Hossain", "ALTAF-HOSSAIN.png", "reg-553", []),
    ("jewel", "Salman Zahid Jewel", "SALMAN-ZAHID-JEWEL.png", "reg-108", []),
    ("elias", "Sheikh Elias Habib", "SHEIKH-ELIAS-HABIB.png", "reg-248", []),
    ("masud", "Masud Chowdhury", "MASUD-CHOWDHURY.png", "reg-382", ["Also printed as President on the Executive Committee 2026 poster. Terms of service were not printed."]),
    ("masud-rana", "Mohammed Masud Rana", "MOHAMMED-MASUD-RANA.png", "reg-756", []),
]
former = {
    "poster": "/images/former-presidents/all-former-presidents-collage.webp",
    "termYearsPublished": False,
    "people": [
        {
            "id": item[0],
            "name": item[1],
            "photo": f"/images/former-presidents/{Path(item[2]).stem}.webp",
            "order": index + 1,
            "memberId": item[3],
            "notes": ["Order follows the published poster, not a confirmed chronological sequence.", *item[4]],
        }
        for index, item in enumerate(former_names)
    ],
}

documents = {
    "documents": [
        {
            "id": "constitution-bn",
            "title": L("Constitution (Bengali)", "গঠনতন্ত্র (বাংলা)"),
            "description": L(
                "Original constitution PDF published by the organization. This file is the controlling text. It has not been retyped or translated on this website.",
                "সংগঠনের প্রকাশিত মূল গঠনতন্ত্রের পিডিএফ। এটিই নিয়ন্ত্রক দলিল। এই ওয়েবসাইটে এটি পুনর্লিখন বা অনুবাদ করা হয়নি।",
            ),
            "category": "constitution",
            "file": "/documents/constitution/yellow-society-constitution.pdf",
            "language": "bn",
            "publishedOn": None,
            "official": True,
            "sourceUrl": f"{UPLOAD}/2025/11/Yellow-Soceity-constitution.pdf",
        },
        {
            "id": "membership-form",
            "title": L("Membership form", "সদস্যপদ ফরম"),
            "description": L(
                "Membership file published on the archive page as Membership Upgrade (24 Jul 26). The PDF is unchanged.",
                "আর্কাইভ পাতায় প্রকাশিত সদস্যপদ ফাইল, শিরোনাম Membership Upgrade (24 Jul 26)। পিডিএফ অপরিবর্তিত।",
            ),
            "category": "forms",
            "file": "/documents/forms/membership-upgrade-24jul26.pdf",
            "language": "unknown",
            "publishedOn": "2026-07-24",
            "official": True,
            "sourceUrl": f"{UPLOAD}/2026/07/MEMBERSHIP-UPGRADE-24JUL26.pdf",
        },
        {
            "id": "graveyard-form",
            "title": L("Graveyard application", "কবরস্থান আবেদন"),
            "description": L(
                "Graveyard form PDF published on the archive page. The file is unchanged.",
                "আর্কাইভ পাতায় প্রকাশিত কবরস্থান ফরম। ফাইল অপরিবর্তিত।",
            ),
            "category": "forms",
            "file": "/documents/forms/graveyard-application.pdf",
            "language": "unknown",
            "publishedOn": None,
            "official": True,
            "sourceUrl": f"{UPLOAD}/2025/11/Grave-Yard-final-version.pdf",
        },
        {
            "id": "nvr-form",
            "title": L("NVR application form", "এনভিআর আবেদন ফরম"),
            "description": L(
                "NVR application form distributed from the legacy homepage. Confirm the current form and fee with the Consulate General of Bangladesh, New York, before use.",
                "লিগ্যাসি হোমপেজ থেকে বিতরণ করা এনভিআর ফরম। ব্যবহারের আগে নিউ ইয়র্কের বাংলাদেশ কনস্যুলেট জেনারেলের কাছে বর্তমান ফরম ও ফি নিশ্চিত করুন।",
            ),
            "category": "forms",
            "file": "/documents/forms/nvr-application-form.pdf",
            "language": "unknown",
            "publishedOn": None,
            "official": False,
            "sourceUrl": f"{UPLOAD}/2026/01/NVR_Application_Form.pdf",
        },
        {
            "id": "magazine-2025",
            "title": L("Magazine 2025", "ম্যাগাজিন ২০২৫"),
            "description": L(
                "Organizational magazine PDF linked from the archive page as Magazine 2025.",
                "আর্কাইভ পাতায় Magazine 2025 হিসেবে সংযুক্ত সাংগঠনিক ম্যাগাজিন।",
            ),
            "category": "magazines",
            "file": "/documents/magazines/ys-magazine-2025.pdf",
            "language": "unknown",
            "publishedOn": None,
            "official": True,
            "sourceUrl": f"{UPLOAD}/2025/11/YS-magazine-2025.pdf",
        },
        {
            "id": "meeting-13",
            "title": L("13th meeting document", "১৩তম সভার দলিল"),
            "description": L(
                "Public media-library file titled YELLOW SOCEITY 13TH METTING. The PDF is unchanged and has not been summarized.",
                "পাবলিক মিডিয়া লাইব্রেরির ফাইল, শিরোনাম YELLOW SOCEITY 13TH METTING। পিডিএফ অপরিবর্তিত এবং সারাংশ তৈরি করা হয়নি।",
            ),
            "category": "meetings",
            "file": "/documents/meetings/yellow-society-13th-meeting.pdf",
            "language": "unknown",
            "publishedOn": None,
            "official": True,
            "sourceUrl": f"{UPLOAD}/2026/04/YELLOW-SOCEITY-13TH-METTING.pdf",
        },
    ]
}
inaug = ROOT / "migration/originals/documents/events/inauguration-ceremony.pdf"
if inaug.exists() and inaug.stat().st_size > 1000 and inaug.read_bytes()[:4] == b"%PDF":
    documents["documents"].append({
        "id": "inauguration-2026",
        "title": L("Inauguration ceremony", "অভিষেক অনুষ্ঠান"),
        "description": L(
            "PDF linked from the legacy news page. The file is unchanged.",
            "লিগ্যাসি সংবাদ পাতায় সংযুক্ত পিডিএফ। ফাইল অপরিবর্তিত।",
        ),
        "category": "events",
        "file": "/documents/events/inauguration-ceremony.pdf",
        "language": "unknown",
        "publishedOn": None,
        "official": True,
        "sourceUrl": f"{UPLOAD}/2026/04/Inauguration-Ceremony.pdf",
    })

events = {
    "events": [
        {
            "id": "reunion-2026",
            "slug": "reunion-2026",
            "title": L("Reunion 2026", "পুনর্মিলনী ২০২৬"),
            "summary": L(
                "The published poster invites members to Reunion 2026 on 27 December 2026 at Phuntsok Deshe Tibetan Community Hall. A start time was not printed.",
                "প্রকাশিত পোস্টারে ২৭ ডিসেম্বর ২০২৬ তারিখে Phuntsok Deshe Tibetan Community Hall-এ পুনর্মিলনী ২০২৬-এর আমন্ত্রণ আছে। শুরুর সময় ছাপা হয়নি।",
            ),
            "date": "2026-12-27",
            "year": 2026,
            "datePrecision": "day",
            "held": False,
            "location": L("Phuntsok Deshe Tibetan Community Hall", "Phuntsok Deshe Tibetan Community Hall"),
            "image": "/images/events/reunion-poster.webp",
            "video": None,
            "sourceUrl": f"{UPLOAD}/2026/09/REUNION-POSTER.png",
        },
        {
            "id": "agm-2026",
            "slug": "annual-general-meeting-2026",
            "title": L("Annual General Meeting", "বার্ষিক সাধারণ সভা"),
            "summary": L(
                "The notice page states that the Annual General Meeting was scheduled for 20 January 2026 and asks members to attend. A venue was not published.",
                "নোটিশ পাতায় বার্ষিক সাধারণ সভা ২০ জানুয়ারি ২০২৬ তারিখে নির্ধারিত বলে জানানো হয়েছে এবং সদস্যদের উপস্থিত থাকতে বলা হয়েছে। স্থান প্রকাশিত হয়নি।",
            ),
            "date": "2026-01-20",
            "year": 2026,
            "datePrecision": "day",
            "held": True,
            "location": None,
            "image": "/images/events/agm-notice.webp",
            "video": None,
            "sourceUrl": "https://yellowsocietynewyork.org/notice/",
        },
        {
            "id": "inauguration-2026",
            "slug": "committee-inauguration-2026",
            "title": L("2026 committee inauguration", "২০২৬ কমিটির অভিষেক"),
            "summary": L(
                "A public video is titled as the inauguration of Yellow Society New York, Inc.’s 2026 committee. A calendar date was not published separately from the year 2026.",
                "একটি পাবলিক ভিডিওর শিরোনামে ইয়েলো সোসাইটি নিউ ইয়র্ক ইনক.-এর ২০২৬ কমিটির অভিষেক অনুষ্ঠিত হয়েছে বলা আছে। ২০২৬ সাল ছাড়া আলাদা তারিখ প্রকাশিত হয়নি।",
            ),
            "date": None,
            "year": 2026,
            "datePrecision": "year",
            "held": True,
            "location": None,
            "image": "/images/events/inauguration-ceremony.webp",
            "video": "/videos/committee-inauguration-2026.mp4",
            "sourceUrl": f"{UPLOAD}/2026/04/Inauguration_Ceremony_page-0001-removebg-preview.png",
        },
    ]
}

memory = []
for number in [n for n in range(3, 67) if n != 65]:
    memory.append({
        "id": f"memory-{number}",
        "src": f"/images/gallery/memory/{number}.webp",
        "alt": L(
            f"Historical photograph {number} from the Yellow Society Memory archive",
            f"ইয়েলো সোসাইটি স্মৃতি আর্কাইভের ঐতিহাসিক আলোকচিত্র {number}",
        ),
        "caption": None,
    })
memory.append({
    "id": "memory-59-3",
    "src": "/images/gallery/memory/59-3.webp",
    "alt": L(
        "Historical photograph 59-3 from the Yellow Society Memory archive",
        "ইয়েলো সোসাইটি স্মৃতি আর্কাইভের ঐতিহাসিক আলোকচিত্র ৫৯-৩",
    ),
    "caption": None,
})

gallery = {
    "albums": [
        {
            "id": "memory",
            "title": L("Yellow Society Memory", "ইয়েলো সোসাইটি স্মৃতি"),
            "description": L(
                "Photographs published in the Yellow Society Memory section of the archive page. Individual captions and years were not published. Image numbers 1, 2, and 65 were not available as image files.",
                "আর্কাইভ পাতার Yellow Society Memory অংশে প্রকাশিত আলোকচিত্র। আলাদা ক্যাপশন বা বছর প্রকাশিত হয়নি। ১, ২ ও ৬৫ নম্বর ছবি ফাইল হিসেবে পাওয়া যায়নি।",
            ),
            "year": None,
            "cover": "/images/gallery/memory/12.webp",
            "images": memory,
        },
        {
            "id": "reunion-2026",
            "title": L("Reunion 2026", "পুনর্মিলনী ২০২৬"),
            "description": L("Poster published for Reunion 2026.", "পুনর্মিলনী ২০২৬-এর প্রকাশিত পোস্টার।"),
            "year": 2026,
            "cover": "/images/events/reunion-poster.webp",
            "images": [{
                "id": "reunion-poster",
                "src": "/images/events/reunion-poster.webp",
                "alt": L("Reunion 2026 poster", "পুনর্মিলনী ২০২৬ পোস্টার"),
                "caption": L("27 December 2026, Phuntsok Deshe Tibetan Community Hall", "২৭ ডিসেম্বর ২০২৬, Phuntsok Deshe Tibetan Community Hall"),
            }],
        },
        {
            "id": "leadership-posters",
            "title": L("Leadership posters", "নেতৃত্বের পোস্টার"),
            "description": L(
                "Posters published for the 2026 executive committee and former presidents.",
                "২০২৬ নির্বাহী কমিটি ও প্রাক্তন সভাপতিদের প্রকাশিত পোস্টার।",
            ),
            "year": 2026,
            "cover": "/images/committee/for-presentation.webp",
            "images": [
                {
                    "id": "ec-poster",
                    "src": "/images/committee/for-presentation.webp",
                    "alt": L("Executive Committee 2026 poster", "নির্বাহী কমিটি ২০২৬ পোস্টার"),
                    "caption": L("Executive Committee 2026", "নির্বাহী কমিটি ২০২৬"),
                },
                {
                    "id": "fp-poster",
                    "src": "/images/former-presidents/all-former-presidents-collage.webp",
                    "alt": L("Former presidents poster", "প্রাক্তন সভাপতিদের পোস্টার"),
                    "caption": L("Our Former Presidents", "আমাদের প্রাক্তন সভাপতিগণ"),
                },
            ],
        },
    ]
}

resources = {
    "resources": [
        {
            "id": "consulate",
            "title": L("Consulate General of Bangladesh, New York", "বাংলাদেশ কনস্যুলেট জেনারেল, নিউ ইয়র্ক"),
            "description": L(
                "The legacy homepage linked the consulate’s NVR materials and displayed the consulate name. Use the consulate’s own website for current services.",
                "লিগ্যাসি হোমপেজ কনস্যুলেটের এনভিআর উপকরণ সংযুক্ত করেছিল এবং কনস্যুলেটের নাম দেখিয়েছিল। বর্তমান সেবার জন্য কনস্যুলেটের নিজস্ব ওয়েবসাইট ব্যবহার করুন।",
            ),
            "href": "https://bdcgny.org/",
            "external": True,
            "verifyBeforeUse": True,
        },
        {
            "id": "nvr-local",
            "title": L("NVR form copy held on this site", "এই সাইটে রাখা এনভিআর ফরমের কপি"),
            "description": L(
                "Copy downloaded from the legacy site. The previous homepage also published a fee of US $88, described there as applicable from 1 June 2025, payable to the Consulate General of Bangladesh, New York, by money order, credit card, cashier’s check, or official check not older than 30 days. Cash, personal checks, and online payment were said not to be accepted, and fees were said to be non-refundable. Treat that fee text as historical. Confirm the current amount and rules with the consulate.",
                "লিগ্যাসি সাইট থেকে নেওয়া কপি। আগের হোমপেজে ৮৮ মার্কিন ডলার ফির কথা ছিল, যা সেখানে ১ জুন ২০২৫ থেকে প্রযোজ্য বলা হয়েছিল। এটি পুরনো তথ্য হিসেবে ধরুন। বর্তমান অর্থ ও নিয়ম কনস্যুলেটের কাছে নিশ্চিত করুন।",
            ),
            "href": "/documents/forms/nvr-application-form.pdf",
            "external": False,
            "verifyBeforeUse": True,
        },
        {
            "id": "nvr-consulate-copy",
            "title": L("NVR form previously linked at the consulate", "কনস্যুলেটে আগে সংযুক্ত এনভিআর ফরম"),
            "description": L(
                "The legacy homepage linked this consulate file in addition to its own copy. The remote file may change or be removed.",
                "লিগ্যাসি হোমপেজ নিজের কপির পাশাপাশি কনস্যুলেটের এই ফাইল সংযুক্ত করেছিল। দূরের ফাইল বদলাতে বা সরে যেতে পারে।",
            ),
            "href": "https://bdcgny.org/uploads/files/NVR_Application_Form.pdf",
            "external": True,
            "verifyBeforeUse": True,
        },
    ]
}

organization = {
    "legalName": "Yellow Society New York, Inc.",
    "bengaliName": "ইয়েলো সোসাইটি নিউ ইয়র্ক ইনক.",
    "established": 1994,
    "slogan": L(
        "We may differ as individuals, but for the sake of our organization, we stand united.",
        "ব্যক্তি হিসেবে আমরা ভিন্ন হতে পারি, কিন্তু সংগঠনের স্বার্থে আমরা ঐক্যবদ্ধ।",
    ),
    "motto": L("Unity, Friendship, Brotherhood", "ঐক্য, বন্ধুত্ব, ভ্রাতৃত্ব"),
    "logo": "/images/branding/logo-transparent-round.webp",
    "welcome": L(
        "Yellow Society New York Inc. is the largest nonprofit organization in USA. It exemplifies unity, compassion, and collaboration within the Bangladeshi expatriate community. Founded in 1994 by a small group of like-minded friends and brothers, the organization has grown to become the largest and most prominent association of Bangladeshi taxi and limousine drivers in the United States.",
        "ইয়েলো সোসাইটি নিউ ইয়র্ক ইনক. যুক্তরাষ্ট্রের বৃহত্তম অলাভজনক সংগঠন। এটি প্রবাসী বাংলাদেশি কমিউনিটিতে ঐক্য, সহমর্মিতা ও সহযোগিতার দৃষ্টান্ত। ১৯৯৪ সালে কয়েকজন সমমনা বন্ধু ও ভাইয়ের উদ্যোগে প্রতিষ্ঠিত এই সংগঠন যুক্তরাষ্ট্রে বাংলাদেশি ট্যাক্সি ও লিমুজিন চালকদের বৃহত্তম ও প্রধান সংগঠনে পরিণত হয়েছে।",
    ),
    "address": {
        "line1": "8765 Francis Lewis Blvd",
        "city": "Queens Village",
        "state": "NY",
        "postalCode": "11427",
    },
    "phone": None,
    "email": None,
}

social = {
    "links": [],
    "note": "No Facebook, Instagram, YouTube, or other social profile URL was published on the legacy website pages that were reviewed.",
}

write("members.json", {"members": members})
write("committees.json", committees)
write("former-presidents.json", former)
write("documents.json", documents)
write("events.json", events)
write("gallery.json", gallery)
write("resources.json", resources)
write("organization.json", organization)
write("social-links.json", social)
write("navigation.json", {
    "items": [
        {"href": "/", "key": "home"},
        {"href": "/about/", "key": "about"},
        {"href": "/leadership/", "key": "leadership"},
        {"href": "/membership/", "key": "membership"},
        {"href": "/governance/", "key": "governance"},
        {"href": "/news/", "key": "news"},
        {"href": "/events/", "key": "events"},
        {"href": "/gallery/", "key": "gallery"},
        {"href": "/documents/", "key": "documents"},
        {"href": "/resources/", "key": "resources"},
        {"href": "/contact/", "key": "contact"},
    ]
})
write("memorials.json", {
    "records": [],
    "banner": "/images/memorials/late-member-banner.webp",
    "note": "The legacy Late Members page was marked under construction and did not publish individual names."
})

pages = {
    "en": {
        "about.md": """---
title: About us
translationStatus: source
---
The account below is the founding text published on the legacy About Us page. It is kept in the first person used there.

## Objective

Our objective is to establish a vibrant “Piece of Bangladesh” in the USA, ensuring that our collective responsibility, duty, and mutual cooperation are perpetually sustained through our organization.

## Founding

The organization was founded in 1994 through friendly gatherings among a few close friends. It all began with discussions filled with ideas, thoughts, and shared sentiments.

The year was 1994. During breaks at work—especially over cups of tea—lively conversations would take place. These chats often revolved around the joys, sorrows, and struggles of family life. Everyone quietly felt that, in this distant land, there was no one outside their own family to stand by them in times of need.

Driven by that realization, a few of us friends decided to form an organization that would allow us to support one another in both good times and bad. Membership would be open only to those sharing the same profession and mindset.

No sooner said than done—on a day off in 1994, all the friends gathered together, and through that heartfelt meeting, **Yellow Society of New York, Inc.** was born.

## Slogan

“We may differ as individuals, but for the sake of our organization, we stand united.”
""",
        "membership.md": """---
title: Membership
translationStatus: source
---
## Who could join

The published founding account says membership would be open only to those sharing the same profession and mindset. The homepage welcome describes the organization as an association of Bangladeshi taxi and limousine drivers.

Named membership categories, dues, and a full rulebook were not published as separate web pages. The Bengali constitution PDF is the controlling document. A membership form PDF is available in the document center.

## What is not published here

Private addresses, telephone numbers, email addresses, nominees, financial records, and medical information are not part of this public directory.
""",
        "governance.md": """---
title: Governance
translationStatus: source
---
## Controlling document

The Bengali constitution PDF is the controlling constitutional text. An approved English constitution was not found on the public website. This site does not replace the PDF with a summary.

## What the public site showed

The 2026 executive committee poster prints these offices: President, Vice President, General Secretary, Joint Secretary, Organizing Secretary, Treasurer, Joint Treasurer, Publicity Secretary, Cultural Secretary, Sports Secretary, Office Secretary, and Executive Member.

Election procedure, quorum, and amendment history were not published as separate pages. Read the constitution PDF for those rules. No article-by-article English rendering is offered here, because that would be an unofficial translation.
""",
        "privacy.md": """---
title: Privacy
translationStatus: draft-requires-approval
---
## Draft for organizational and legal review

This privacy notice is a working draft for Yellow Society New York, Inc. It is not a lawyer-approved policy until the organization adopts it.

## What this website publishes

The site republishes information that was already on the public legacy website: the office address, organizational history, committee and former-president posters, member names, registration numbers, and photographs shown on the public All Members page, news, event posters, and documents.

It does not add private member files, dues records, nominee details, or personal contact details.

## Contact form

If a form endpoint is configured, the message you type is sent to that endpoint. Until an endpoint is configured, the form does not transmit a message. Do not send sensitive personal information through the form.

## Links

Links to the Consulate General of Bangladesh and other outside sites leave this website. Those sites have their own notices.

## Contact

Written correspondence can be sent to the published office: 8765 Francis Lewis Blvd, Queens Village, NY 11427. A telephone number and email address were not published on the legacy site.
""",
        "resources.md": """---
title: Community resources
translationStatus: source
---
The legacy homepage pointed readers to the Consulate General of Bangladesh in New York and to an NVR application form.

Government fees and filing rules change. The fee text that used to appear on the homepage is preserved on the resources page only as previously published information, with a warning to confirm it before anyone relies on it.
""",
    },
    "bn": {
        "about.md": """---
title: আমাদের সম্পর্কে
translationStatus: requires-human-review
---
নিচের বিবরণ লিগ্যাসি About Us পাতার ইংরেজি পাঠের অনুবাদ। এটি মানুষের যাচাই ছাড়া দাপ্তরিক পাঠ নয়।

## উদ্দেশ্য

আমাদের উদ্দেশ্য যুক্তরাষ্ট্রে বাংলাদেশের একটি সজীব “Piece of Bangladesh” গড়ে তোলা, যাতে আমাদের সম্মিলিত দায়িত্ব, কর্তব্য ও পারস্পরিক সহযোগিতা এই সংগঠনের মাধ্যমে স্থায়ী থাকে।

## প্রতিষ্ঠা

১৯৯৪ সালে কয়েকজন ঘনিষ্ঠ বন্ধুর আড্ডা থেকে সংগঠনটি গড়ে ওঠে। শুরুটা হয়েছিল ভাবনা, চিন্তা ও অনুভূতি ভাগ করে নেওয়ার মধ্য দিয়ে।

১৯৯৪ সাল। কাজের ফাঁকে, বিশেষ করে চা-খানা আড্ডায়, পারিবারিক জীবনের সুখ-দুঃখ ও সংগ্রাম নিয়ে কথা হতো। সবাই নিঃশব্দে অনুভব করতেন, এই দূরদেশে নিজের পরিবারের বাইরে বিপদে পাশে দাঁড়ানোর মানুষ নেই।

সেই বোধ থেকে কয়েকজন বন্ধু এমন একটি সংগঠন গড়ার সিদ্ধান্ত নেন, যা সুখ ও দুঃখে একে অপরের পাশে থাকবে। সদস্যপদ খোলা থাকবে শুধু তাদের জন্য, যাদের পেশা ও মানসিকতা একই।

১৯৯৪ সালের একটি ছুটির দিনে বন্ধুরা একত্র হন, এবং সেই সভাতেই **Yellow Society of New York, Inc.** জন্ম নেয়।

## স্লোগান

“ব্যক্তি হিসেবে আমরা ভিন্ন হতে পারি, কিন্তু সংগঠনের স্বার্থে আমরা ঐক্যবদ্ধ।”
""",
        "membership.md": """---
title: সদস্যপদ
translationStatus: requires-human-review
---
## কারা যোগ দিতে পারতেন

প্রকাশিত প্রতিষ্ঠাকালীন বিবরণে বলা আছে, সদস্যপদ খোলা থাকবে শুধু তাদের জন্য যাদের পেশা ও মানসিকতা একই। হোমপেজের স্বাগত বার্তায় সংগঠনটিকে বাংলাদেশি ট্যাক্সি ও লিমুজিন চালকদের সংগঠন বলা হয়েছে।

নামযুক্ত সদস্য শ্রেণি, চাঁদা, বা আলাদা নিয়মাবলি ওয়েবপাতায় প্রকাশিত হয়নি। বাংলা গঠনতন্ত্রের পিডিএফ-ই নিয়ন্ত্রক দলিল। সদস্যপদ ফরম নথি কেন্দ্রে আছে।

## এখানে যা প্রকাশিত নয়

ব্যক্তিগত ঠিকানা, টেলিফোন, ইমেইল, নমিনি, আর্থিক হিসাব ও চিকিৎসা তথ্য এই পাবলিক তালিকার অংশ নয়।
""",
        "governance.md": """---
title: শাসনব্যবস্থা
translationStatus: requires-human-review
---
## নিয়ন্ত্রক দলিল

বাংলা গঠনতন্ত্রের পিডিএফ-ই সাংবিধানিক নিয়ন্ত্রক পাঠ। পাবলিক ওয়েবসাইটে অনুমোদিত ইংরেজি গঠনতন্ত্র পাওয়া যায়নি। এই সাইট পিডিএফের বদলে সারাংশ বসায় না।

## পাবলিক সাইটে যা ছিল

২০২৬ নির্বাহী কমিটির পোস্টারে এই পদগুলো ছাপা: সভাপতি, সহ-সভাপতি, সাধারণ সম্পাদক, যুগ্ম সম্পাদক, সাংগঠনিক সম্পাদক, কোষাধ্যক্ষ, যুগ্ম কোষাধ্যক্ষ, প্রচার সম্পাদক, সাংস্কৃতিক সম্পাদক, ক্রীড়া সম্পাদক, অফিস সম্পাদক ও কার্যনির্বাহী সদস্য।

নির্বাচন পদ্ধতি, কোরাম ও সংশোধনের ইতিহাস আলাদা পাতায় প্রকাশিত হয়নি। সেই নিয়মের জন্য গঠনতন্ত্রের পিডিএফ পড়ুন। অনুমোদন ছাড়া ইংরেজি অনুচ্ছেদ-ভিত্তিক পাঠ এখানে দেওয়া হয়নি।
""",
        "privacy.md": """---
title: গোপনীয়তা
translationStatus: draft-requires-approval
---
## খসড়া — সাংগঠনিক ও আইনি পর্যালোচনা প্রয়োজন

এই গোপনীয়তা নোটিশ Yellow Society New York, Inc.-এর একটি খসড়া। সংগঠন এটি গ্রহণ না করা পর্যন্ত এটি আইনজীবীর অনুমোদিত নীতি নয়।

## এই ওয়েবসাইট যা প্রকাশ করে

সাইটটি সেই তথ্য আবার প্রকাশ করে যা আগে পাবলিক লিগ্যাসি ওয়েবসাইটে ছিল: অফিসের ঠিকানা, ইতিহাস, কমিটি ও প্রাক্তন সভাপতির পোস্টার, All Members পাতায় দেখানো নাম, নিবন্ধন নম্বর ও আলোকচিত্র, সংবাদ, অনুষ্ঠানের পোস্টার ও দলিল।

এতে ব্যক্তিগত সদস্য ফাইল, চাঁদার হিসাব, নমিনির তথ্য বা ব্যক্তিগত যোগাযোগ যোগ করা হয় না।

## যোগাযোগ ফরম

ফরম এন্ডপয়েন্ট কনফিগার থাকলে আপনার লেখা বার্তা সেখানে যায়। এন্ডপয়েন্ট না থাকলে ফরম কোনো বার্তা পাঠায় না। ফরমে সংবেদনশীল ব্যক্তিগত তথ্য পাঠাবেন না।

## লিংক

বাংলাদেশ কনস্যুলেট জেনারেল ও অন্য বাইরের সাইটের লিংক এই ওয়েবসাইটের বাইরে নিয়ে যায়। সেই সাইটের নিজস্ব নোটিশ আছে।

## যোগাযোগ

চিঠি পাঠানো যায় প্রকাশিত অফিসে: 8765 Francis Lewis Blvd, Queens Village, NY 11427। লিগ্যাসি সাইটে টেলিফোন বা ইমেইল প্রকাশিত হয়নি।
""",
        "resources.md": """---
title: কমিউনিটি তথ্য
translationStatus: requires-human-review
---
লিগ্যাসি হোমপেজ পাঠকদের নিউ ইয়র্কের বাংলাদেশ কনস্যুলেট জেনারেল ও একটি এনভিআর আবেদন ফরমের দিকে নিয়ে যেত।

সরকারি ফি ও দাখিলের নিয়ম বদলায়। হোমপেজে আগে যে ফির কথা ছিল, তা শুধু পুরনো প্রকাশিত তথ্য হিসেবে রাখা হয়েছে। তার ওপর নির্ভর করার আগে কনস্যুলেটে নিশ্চিত করতে হবে।
""",
    },
}

news = {
    "en": {
        "reunion-2026.md": """---
title: Reunion 2026
date: 2026-12-27
category: event
summary: Poster invitation for 27 December 2026 at Phuntsok Deshe Tibetan Community Hall.
translationStatus: source
---
Yellow Society New York, Inc. published a poster inviting people to **Reunion 2026** on 27 December 2026 at Phuntsok Deshe Tibetan Community Hall.

The poster line reads: “Reuniting Hearts. Celebrating Our Legacy.” A start time and ticket price were not printed.

The poster is the source for this notice. This page does not add a schedule beyond what is printed there.
""",
        "annual-general-meeting-2026.md": """---
title: Annual General Meeting scheduled for 20 January 2026
date: 2026-01-20
category: announcement
summary: The notice page asked members to attend the Annual General Meeting on 20 January 2026.
translationStatus: source
---
The legacy notice page stated:

“Yellow Society New York Inc. Annual General Meeting date has been scheduled on 20th January 2026. Therefore, requesting to present all the respective members on the Occasion.”

A venue was not published on that page.
""",
        "committee-inauguration-2026.md": """---
title: 2026 committee inauguration
date: 2026-04-01
category: leadership
summary: A public video announces that the 2026 committee inauguration was held. The day and month were not published.
translationStatus: source
---
The organization published a video whose title says the inauguration of Yellow Society New York, Inc.’s new 2026 committee was held.

The date on this article uses April 2026 only because that is the media-library upload month. It is not a published ceremony date.

The Executive Committee 2026 poster is the source for the names and offices shown on the leadership page.
""",
    },
    "bn": {
        "reunion-2026.md": """---
title: পুনর্মিলনী ২০২৬
date: 2026-12-27
category: event
summary: ২৭ ডিসেম্বর ২০২৬, Phuntsok Deshe Tibetan Community Hall-এর পোস্টার আমন্ত্রণ।
translationStatus: requires-human-review
---
ইয়েলো সোসাইটি নিউ ইয়র্ক ইনক. একটি পোস্টার প্রকাশ করেছে, যেখানে **পুনর্মিলনী ২০২৬**-এ আমন্ত্রণ জানানো হয়েছে। তারিখ ২৭ ডিসেম্বর ২০২৬। স্থান Phuntsok Deshe Tibetan Community Hall।

পোস্টারে আছে: “Reuniting Hearts. Celebrating Our Legacy.” শুরুর সময় বা টিকিটের মূল্য ছাপা হয়নি।

এই নোটিশের উৎস সেই পোস্টার। পোস্টারে যা নেই, তা এখানে যোগ করা হয়নি।
""",
        "annual-general-meeting-2026.md": """---
title: বার্ষিক সাধারণ সভা ২০ জানুয়ারি ২০২৬
date: 2026-01-20
category: announcement
summary: নোটিশ পাতায় সদস্যদের ২০ জানুয়ারি ২০২৬ তারিখের বার্ষিক সাধারণ সভায় আসতে বলা হয়েছে।
translationStatus: requires-human-review
---
লিগ্যাসি নোটিশ পাতায় বলা হয়েছিল, Yellow Society New York Inc.-এর বার্ষিক সাধারণ সভা ২০ জানুয়ারি ২০২৬ তারিখে নির্ধারিত হয়েছে এবং সংশ্লিষ্ট সদস্যদের উপস্থিত থাকতে অনুরোধ করা হয়েছে।

সেই পাতায় স্থান প্রকাশিত হয়নি।
""",
        "committee-inauguration-2026.md": """---
title: ২০২৬ কমিটির অভিষেক
date: 2026-04-01
category: leadership
summary: একটি পাবলিক ভিডিওতে ২০২৬ কমিটির অভিষেক অনুষ্ঠিত হয়েছে বলা আছে। দিন ও মাস আলাদাভাবে প্রকাশিত হয়নি।
translationStatus: requires-human-review
---
সংগঠন একটি ভিডিও প্রকাশ করেছে, যার শিরোনামে ইয়েলো সোসাইটি নিউ ইয়র্ক ইনক.-এর ২০২৬ সালের নতুন কমিটির অভিষেক অনুষ্ঠিত হয়েছে বলা আছে।

এই নিবন্ধের তারিখে এপ্রিল ২০২৬ রাখা হয়েছে শুধু মিডিয়া লাইব্রেরির আপলোড মাস হিসেবে। এটি প্রকাশিত অনুষ্ঠানের তারিখ নয়।

নেতৃত্ব পাতার নাম ও পদ Executive Committee 2026 পোস্টার থেকে নেওয়া।
""",
    },
}

for locale, files in pages.items():
    folder = ROOT / "src" / "content" / locale
    folder.mkdir(parents=True, exist_ok=True)
    for name, text in files.items():
        (folder / name).write_text(text.strip() + "\n", encoding="utf-8")

for locale, files in news.items():
    folder = ROOT / "src" / "content" / locale / "news"
    folder.mkdir(parents=True, exist_ok=True)
    for name, text in files.items():
        (folder / name).write_text(text.strip() + "\n", encoding="utf-8")

print(f"members {len(members)} former {len(former['people'])} albums {len(gallery['albums'])} memory {len(memory)}")
