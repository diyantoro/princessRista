import { useCallback, useEffect, useRef, useState } from "react";
import config from "../config.js";
import { t } from "../lib/template.js";
import { useHeadingFocus } from "../hooks/useHeadingFocus.js";
import { ArrowIcon, BlowIcon } from "./icons.jsx";

const CANDLE_COUNT = 3;

export default function CandlesScreen({ reducedMotion, onNext }) {
  const T = config.texts;
  const titleRef = useHeadingFocus();
  const wishTitleRef = useRef(null);
  const blowTimers = useRef([]);
  const [candlesOut, setCandlesOut] = useState(() =>
    Array.from({ length: CANDLE_COUNT }, () => false)
  );
  const [wishShown, setWishShown] = useState(false);

  const blowCandle = useCallback((index) => {
    setCandlesOut((previous) => {
      if (previous[index]) {
        return previous;
      }

      return previous.map((isOut, itemIndex) =>
        itemIndex === index ? true : isOut
      );
    });
  }, []);

  useEffect(() => {
    if (candlesOut.every(Boolean)) {
      setWishShown(true);
    }
  }, [candlesOut]);

  useEffect(() => {
    if (!wishShown) {
      return undefined;
    }

    const timer = window.setTimeout(
      () => {
        const wishTitle = wishTitleRef.current;
        if (!wishTitle) {
          return;
        }

        try {
          wishTitle.focus({ preventScroll: true });
        } catch (error) {
          wishTitle.focus();
        }
      },
      reducedMotion ? 0 : 260
    );

    return () => window.clearTimeout(timer);
  }, [wishShown, reducedMotion]);

  useEffect(
    () => () => {
      blowTimers.current.forEach((timer) => window.clearTimeout(timer));
      blowTimers.current = [];
    },
    []
  );

  const blowAllCandles = () => {
    if (wishShown) {
      return;
    }

    if (reducedMotion) {
      setCandlesOut(Array.from({ length: CANDLE_COUNT }, () => true));
      return;
    }

    for (let index = 0; index < CANDLE_COUNT; index += 1) {
      const timer = window.setTimeout(() => blowCandle(index), index * 110);
      blowTimers.current.push(timer);
    }
  };

  return (
    <section
      className="screen screen--candles"
      id="screen-candles"
      data-screen="candles"
      aria-labelledby="candlesTitle"
    >
      <div className="screen-inner candles-inner">
        <p className="eyebrow" id="candlesEyebrow">
          {t(T.candles.eyebrow)}
        </p>
        <h2
          ref={titleRef}
          className="display screen-title"
          id="candlesTitle"
          tabIndex={-1}
        >
          {t(T.candles.title)}
        </h2>
        <p className="lead lead--compact" id="candlesLead">
          {t(T.candles.lead)}
        </p>

        <div
          className={`cake-scene${wishShown ? " is-wished" : ""}`}
          id="cakeScene"
        >
          <div
            className="cake"
            role="group"
            aria-label={t(T.candles.cakeLabel)}
          >
            <div className="candles" id="candles">
              {candlesOut.map((isOut, index) => (
                <button
                  key={index}
                  className={`candle${isOut ? " is-out" : ""}`}
                  type="button"
                  data-candle={index}
                  aria-label={t(T.candles.candleLabel, { index: index + 1 })}
                  onClick={() => blowCandle(index)}
                >
                  <span className="candle__flame"></span>
                  <span className="candle__smoke"></span>
                  <span className="candle__wick"></span>
                  <span className="candle__stick"></span>
                </button>
              ))}
            </div>

            <div className="cake__top">
              <span className="cake__frosting" aria-hidden="true"></span>
              <span className="cake__sprinkles" aria-hidden="true"></span>
              <span className="cake__heart" aria-hidden="true">
                ♥
              </span>
            </div>
            <div className="cake__bottom">
              <span className="cake__frosting" aria-hidden="true"></span>
              <span className="cake__sprinkles" aria-hidden="true"></span>
              <span
                className="cake__swirl cake__swirl--one"
                aria-hidden="true"
              ></span>
              <span
                className="cake__swirl cake__swirl--two"
                aria-hidden="true"
              ></span>
              <span
                className="cake__swirl cake__swirl--three"
                aria-hidden="true"
              ></span>
            </div>
            <span className="cake__plate" aria-hidden="true"></span>
          </div>
        </div>

        {!wishShown && (
          <div className="blow-area" id="blowArea">
            <p className="tap-hint" id="candleHint">
              {t(T.candles.tapHint)}
            </p>
            <button
              className="btn btn--blow"
              id="blowBtn"
              type="button"
              onClick={blowAllCandles}
            >
              <BlowIcon />
              <span>{t(T.candles.blow)}</span>
            </button>
          </div>
        )}

        {wishShown && (
          <div className="wish" id="wish" role="status">
            <span className="wish__icon" aria-hidden="true">
              ✦
            </span>
            <h3
              ref={wishTitleRef}
              className="wish__title"
              id="wishTitle"
              tabIndex={-1}
            >
              {t(T.candles.wishTitle)}
            </h3>
            <p className="wish__text" id="wishText">
              {t(T.candles.wishText)}
            </p>
            <button
              className="btn btn--primary"
              id="candlesNext"
              type="button"
              onClick={onNext}
            >
              <span>{t(T.candles.next)}</span>
              <ArrowIcon />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
