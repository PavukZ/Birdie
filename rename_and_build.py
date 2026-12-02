import os
import json

# Словарь: старое имя файла (без расширения) -> новый id
RENAME_MAP = {
    "5b0185dff2350258f211f312": "anser_anser",
    "i (61)": "anas_platyrhynchos",
    "img3201_0": "anas_crecca",
    "i (60)": "accipiter_gentilis",
    "gefd9NLW0": "accipiter_nisus",
    "Bolotnyy-lun-8-90": "circus_aeruginosus",
    "i (59)": "milvus_korschun",
    "15a6d93ddbded224f9a6b3a281fd2": "aquila_chrysaetos",
    "i (58)": "buteo_buteo",
    "a88ba96ca8791143c77f1101ac13acf": "falco_peregrinus",
    "i (57)": "falco_tinnunculus",
    "kuropatka": "lagopus_lagopus",
    "img2830_6": "lyrurus_tetrix",
    "scale_1200": "tetrao_urogallus",
    "i (56)": "tetrastes_bonasia",
    "thumb_585": "coturnix_coturnix",
    "i (55)": "phasianus_colchicus",
    "424230_600": "perdix_perdix",
    "i (54)": "grus_grus",
    "e7cb06c78154141b0c51649c0fdf11f2": "otis_tarda",
    "bekas": "gallinago_gallinago",
    "anyconv.com__photo_2024-07-09_14-47-49": "scolopax_rusticola",
    "kronshnep": "numenius_arquata",
    "Gull_ca_usa": "larus_ridibundus",
    "Columba_palumbus_EM1B1397_(27445478998)": "columba_palumbus",
    "i (53)": "cuculus_canorus",
    "i (52)": "bubo_bubo",
    "i (51)": "surnia_ulula",
    "i (50)": "glaucidium_passerinum",
    "eikave": "strix_aluco",
    "i (48)": "asio_otus",
    "i (46)": "caprimulgus_europaeus",
    "i (45)": "apus_apus",
    "1381723092.1726366248603": "upupa_epops",
    "i (44)": "dendrocopos_major",
    "i (43)": "picus_viridis",
    "i (42)": "dryocopus_martius",
    "istockphoto-1243436812-612x612": "hirundo_rustica",
    "AlaudaArvensis001": "alauda_arvensis",
    "smart_crop_516290": "motacilla_alba",
    "6576605": "anthus_trivialis",
    "i (41)": "lanius_cristatus",
    "i (40)": "bombycilla_garrulus",
    "5cccbae921d20fa4d06379b986d115": "troglodytes_troglodytes",
    "i (39)": "turdus_pilaris",
    "i (38)": "phoenicurus_phoenicurus",
    "i (37)": "luscinia_luscinia",
    "i (36)": "aegithalos_caudatus",
    "slavka-chernogolovka-ptitsa-foto_35": "sylvia_atricapilla",
    "740-1590519931": "hippolais_icterina",
    "i (35)": "phylloscopus_trochilus",
    "i (34)": "regulus_regulus",
    "Ficedula-hypoleuca-1160x653": "muscicapa_hypoleuca",
    "2207146": "muscicapa_striata",
    "Parus_major_poised": "parus_major",
    "i (33)": "parus_cristatus",
    "060120171": "parus_atricapillus",
    "11107544": "sitta_europaea",
    "10481365": "certhia_familiaris",
    "i (32)": "emberiza_citrinella",
    "i (31)": "chloris_chloris",
    "323": "carduelis_carduelis",
    "5bc793f0e2a95fe548e25aa8d388fc80": "spinus_spinus",
    "218af7e605": "pyrrhula_pyrrhula",
    "1-8": "loxia_curvirostra",
    "Fringilla_coelebs_1": "fringilla_coelebs",
    "ChatGPT_Image_27_._20": "passer_domesticus",
    "og_og_1517150428249889979": "sturnus_vulgaris",
    "11-7": "oriolus_oriolus",
    "CorvusCorax001": "corvus_corax",
    "cabd959350bab53a73244037b07a4101": "corvus_corone",
    "56ed964413": "pica_pica",
    "i (30)": "garrulus_glandarius",
    "37a856ed74a177ac2ffb26f391cc073a": "nucifraga_caryocatactes"
}

# Дополнительные сложные имена, которые трудно занести в словарь из-за спецсимволов
EXTRA_PREFIXES = {
    "nZZ4cGBD": "coracias_garrulus",
    "Трёхпалый_дятел": "picoides_tridactylus",
    "Лазоревка": "parus_coeruleus"
}

BIRDS_DATA = [
    # (id, русское, латынь, семейство)
    ("anser_anser", "Гусь серый", "Anser anser", "Anatidae"), ("anas_platyrhynchos", "Кряква", "Anas platyrhynchos", "Anatidae"), ("anas_crecca", "Чирок-свистунок", "Anas crecca", "Anatidae"),
    ("accipiter_gentilis", "Тетеревятник", "Accipiter gentilis", "Accipitridae"), ("accipiter_nisus", "Перепелятник", "Accipiter nisus", "Accipitridae"), ("circus_aeruginosus", "Лунь болотный", "Circus aeruginosus", "Accipitridae"), ("milvus_korschun", "Коршун черный", "Milvus korschun", "Accipitridae"), ("aquila_chrysaetos", "Беркут", "Aquila chrysaetos", "Accipitridae"), ("buteo_buteo", "Канюк (сарыч)", "Buteo buteo", "Accipitridae"),
    ("falco_peregrinus", "Сапсан", "Falco peregrinus", "Falconidae"), ("falco_tinnunculus", "Пустельга", "Falco tinnunculus", "Falconidae"),
    ("lagopus_lagopus", "Белая куропатка", "Lagopus lagopus", "Tetraonidae"), ("lyrurus_tetrix", "Тетерев", "Lyrurus tetrix", "Tetraonidae"), ("tetrao_urogallus", "Глухарь", "Tetrao urogallus", "Tetraonidae"), ("tetrastes_bonasia", "Рябчик", "Tetrastes bonasia", "Tetraonidae"),
    ("coturnix_coturnix", "Перепел", "Coturnix coturnix", "Phasianidae"), ("phasianus_colchicus", "Фазан", "Phasianus colchicus", "Phasianidae"), ("perdix_perdix", "Серая куропатка", "Perdix perdix", "Phasianidae"),
    ("grus_grus", "Журавль серый", "Grus grus", "Gruidae"), ("otis_tarda", "Дрофа", "Otis tarda", "Otididae"),
    ("gallinago_gallinago", "Бекас", "Gallinago gallinago", "Charadriidae"), ("scolopax_rusticola", "Вальдшнеп", "Scolopax rusticola", "Charadriidae"), ("numenius_arquata", "Кроншнеп большой", "Numenius arquata", "Charadriidae"),
    ("larus_ridibundus", "Чайка обыкновенная", "Larus ridibundus", "Laridae"), ("columba_palumbus", "Вяхирь", "Columba palumbus", "Columbidae"), ("cuculus_canorus", "Кукушка обыкновенная", "Cuculus canorus", "Cuculidae"),
    ("bubo_bubo", "Филин", "Bubo bubo", "Strigidae"), ("surnia_ulula", "Ястребиная сова", "Surnia ulula", "Strigidae"), ("glaucidium_passerinum", "Воробьиный сыч", "Glaucidium passerinum", "Strigidae"), ("strix_aluco", "Неясыть обыкновенная", "Strix aluco", "Strigidae"), ("asio_otus", "Ушастая сова", "Asio otus", "Strigidae"),
    ("caprimulgus_europaeus", "Козодой обыкновенный", "Caprimulgus europaeus", "Caprimulgidae"), ("apus_apus", "Стриж черный", "Apus apus", "Apodidae"), ("coracias_garrulus", "Сизоворонка", "Coracias garrulus", "Coraciidae"), ("upupa_epops", "Удод", "Upupa epops", "Upupidae"),
    ("dendrocopos_major", "Большой пестрый дятел", "Dendrocopos major", "Picidae"), ("picus_viridis", "Зеленый дятел", "Picus viridis", "Picidae"), ("dryocopus_martius", "Желна", "Dryocopus martius", "Picidae"), ("picoides_tridactylus", "Трехпалый дятел", "Picoides tridactylus", "Picidae"),
    ("hirundo_rustica", "Ласточка деревенская", "Hirundo rustica", "Hirundinidae"), ("alauda_arvensis", "Жаворонок полевой", "Alauda arvensis", "Alaudidae"), ("motacilla_alba", "Трясогузка белая", "Motacilla alba", "Motacillidae"), ("anthus_trivialis", "Конек лесной", "Anthus trivialis", "Motacillidae"), ("lanius_cristatus", "Сорокопут-жулан", "Lanius cristatus", "Laniidae"), ("bombycilla_garrulus", "Свиристель обыкновенный", "Bombycilla garrulus", "Bombycillidae"), ("troglodytes_troglodytes", "Крапивник", "Troglodytes troglodytes", "Troglodytidae"),
    ("turdus_pilaris", "Дрозд-рябинник", "Turdus pilaris", "Turdidae"), ("phoenicurus_phoenicurus", "Горихвостка обыкновенная", "Phoenicurus phoenicurus", "Turdidae"), ("luscinia_luscinia", "Соловей обыкновенный", "Luscinia luscinia", "Turdidae"), ("aegithalos_caudatus", "Длиннохвостая синица", "Aegithalos caudatus", "Paradoxornithidae"),
    ("sylvia_atricapilla", "Славка-черноголовка", "Sylvia atricapilla", "Sylviidae"), ("hippolais_icterina", "Малиновка-пересмешка", "Hippolais icterina", "Sylviidae"), ("phylloscopus_trochilus", "Пеночка-весничка", "Phylloscopus trochilus", "Sylviidae"), ("regulus_regulus", "Королек желтоголовый", "Regulus regulus", "Regulidae"), ("muscicapa_hypoleuca", "Мухоловка-пеструшка", "Muscicapa hypoleuca", "Muscicapidae"), ("muscicapa_striata", "Мухоловка серая", "Muscicapa striata", "Muscicapidae"),
    ("parus_major", "Синица большая", "Parus major", "Paridae"), ("parus_coeruleus", "Лазоревка", "Parus coeruleus", "Paridae"), ("parus_cristatus", "Синица хохлатая", "Parus cristatus", "Paridae"), ("parus_atricapillus", "Гаичка-пухляк", "Parus atricapillus", "Paridae"), ("sitta_europaea", "Поползень обыкновенный", "Sitta europaea", "Sittidae"), ("certhia_familiaris", "Пищуха обыкновенная", "Certhia familiaris", "Certhiidae"), ("emberiza_citrinella", "Овсянка обыкновенная", "Emberiza citrinella", "Emberizidae"),
    ("chloris_chloris", "Зеленушка обыкновенная", "Chloris chloris", "Fringillidae"), ("carduelis_carduelis", "Щегол", "Carduelis carduelis", "Fringillidae"), ("spinus_spinus", "Чиж", "Spinus spinus", "Fringillidae"), ("pyrrhula_pyrrhula", "Снегирь", "Pyrrhula pyrrhula", "Fringillidae"), ("loxia_curvirostra", "Клест-еловик", "Loxia curvirostra", "Fringillidae"), ("fringilla_coelebs", "Зяблик", "Fringilla coelebs", "Fringillidae"),
    ("passer_domesticus", "Воробей домовый", "Passer domesticus", "Ploceidae"), ("sturnus_vulgaris", "Скворец обыкновенный", "Sturnus vulgaris", "Sturnidae"), ("oriolus_oriolus", "Иволга обыкновенная", "Oriolus oriolus", "Oriolidae"),
    ("corvus_corax", "Ворон", "Corvus corax", "Corvidae"), ("corvus_corone", "Ворона", "Corvus corone", "Corvidae"), ("pica_pica", "Сорока", "Pica pica", "Corvidae"), ("garrulus_glandarius", "Сойка", "Garrulus glandarius", "Corvidae"), ("nucifraga_caryocatactes", "Кедровка", "Nucifraga caryocatactes", "Corvidae")
]

def process_folder(folder_path="."):
    found_extensions = {}
    
    for filename in os.listdir(folder_path):
        if not os.path.isfile(os.path.join(folder_path, filename)):
            continue
            
        name, ext = os.path.splitext(filename)
        new_id = None
        
        if name in RENAME_MAP:
            new_id = RENAME_MAP[name]
        else:
            for prefix, mapped_id in EXTRA_PREFIXES.items():
                if name.startswith(prefix):
                    new_id = mapped_id
                    break
                    
        if new_id:
            new_filename = new_id + ext.lower()
            old_filepath = os.path.join(folder_path, filename)
            new_filepath = os.path.join(folder_path, new_filename)
            os.rename(old_filepath, new_filepath)
            found_extensions[new_id] = ext.lower()
            print(f"Переименован: {filename} -> {new_filename}")

    # Генерация birds.js на основе реальных файлов
    birds_js_list = []
    for b_id, ru, latin, family in BIRDS_DATA:
        if b_id in found_extensions:
            ext = found_extensions[b_id]
            photo_path = f"photos/{b_id}{ext}"
            birds_js_list.append(
                f'  {{ id: "{b_id}", photo: "{photo_path}", ru: "{ru}", latin: "{latin}", family: "{family}" }}'
            )
        else:
            print(f"ВНИМАНИЕ: Не найден файл для {b_id} ({ru})")

    js_content = "window.BIRDS = [\n" + ",\n".join(birds_js_list) + "\n];"
    
    with open(os.path.join(folder_path, "birds.js"), "w", encoding="utf-8") as f:
        f.write(js_content)
    print(f"\nГотово! Создан файл birds.js с {len(birds_js_list)} записями.")

if __name__ == "__main__":
    # Запускайте скрипт, находясь в папке с фотографиями
    process_folder(".")