export type SliderItem = {
    year: string,
    text: string
}

export type Slider = {
    [key: string | number]: SliderItem[]
}
