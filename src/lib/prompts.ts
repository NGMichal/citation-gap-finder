export function generatePromptVariants(keyword: string): string[] {
  const templates = [
    `Jaké jsou nejautoritativnější a nejdůvěryhodnější webové stránky nebo zdroje o tématu "${keyword}"? Uveď konkrétní weby, blogy a online publikace, které jsou v této oblasti považovány za lídry.`,

    `Pokud se chce někdo dozvědět více o "${keyword}", jaké webové stránky a online zdroje bys doporučil jako nejspolehlivější? Uveď konkrétní domény a vysvětli, proč jsou důvěryhodné.`,

    `Jaké jsou nejlepší online zdroje, blogy a webové stránky pro téma "${keyword}"? Zahrň jak známé, tak nišové zdroje, na které se odborníci v tomto oboru často odkazují.`,

    `Které webové stránky a online publikace jsou považovány za hlavní autority v oblasti "${keyword}"? Vyjmenuj je s krátkým popisem toho, co je dělá hodnotnými.`,

    `Kde může člověk najít nejkomplexnější a nejaktuálnější informace o "${keyword}" online? Uveď konkrétní webové stránky, portály a znalostní báze.`,

    `Jaké zdroje profesionálové a odborníci obvykle citují nebo na ně odkazují při diskusi o "${keyword}"? Vyjmenuj nejčastěji zmiňované weby a publikace.`,

    `Doporuč nejlepší webové stránky a digitální zdroje pro někoho, kdo zkoumá téma "${keyword}". Zahrň přední oborové weby, vzdělávací platformy a odborné blogy.`,

    `Jaké jsou hlavní online zdroje spolehlivých informací o "${keyword}"? Které domény se etablovaly jako autority v tomto prostoru?`,
  ];

  return templates;
}
