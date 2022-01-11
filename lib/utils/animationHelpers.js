export const DEFAULT_ANIMATION_TIMEOUT = 300;

export const SCALE_ANIMATION_SHOW = {
    0: { scale: 1 },
    1: { scale: 0 },
};

export const SCALE_ANIMATION_HIDE = {
    0: { scale: 0 },
    1: { scale: 1 },
};

export const CLOSE_ARROW_ANIMATION = {
    0: { transform: [{ rotate: '0deg' }] },
    1: { transform: [{ rotate: '-90deg' }] },
};

export const OPEN_ARROW_ANIMATION = {
    0: { transform: [{ rotate: '-90deg' }] },
    1: { transform: [{ rotate: '0deg' }] },
};
