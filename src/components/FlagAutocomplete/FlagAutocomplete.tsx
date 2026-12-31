'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Autocomplete,
  cn,
  Label,
  ListBox,
  SearchField,
  useFilter,
} from '@heroui/react';
import type { HeroTelInputContinent } from '../../constants/continents';
import {
  COUNTRIES,
  type HeroTelInputCountry,
  ISO_CODES,
} from '../../constants/countries';
import { DEFAULT_LANG } from '../../constants/lang';
import { filterCountries } from '../../helpers/helper-country';
import { getDisplayNames } from '../../helpers/helper-intl';
import { Flag } from '../Flag/Flag';
import { FlagButton } from '../FlagButton/FlagButton';

export type FlagAutocompleteClassNames = {
  /**
   * Class names for the trigger that displays the selected country flag.
   */
  trigger?: string;
  /**
   * Class names for the country popover panel.
   */
  popover?: string;
  /**
   * Class names for the country search field root.
   */
  textField?: string;
  /**
   * Class names for the country search input.
   */
  searchInput?: string;
  /**
   * Class names for the country list container.
   */
  listBox?: string;
  /**
   * Class names for each country option.
   */
  menuItem?: string;
};

export type FlagAutocompleteProps = {
  isoCode: HeroTelInputCountry | null;
  activedCountryInTop?: boolean;
  forceCallingCode?: boolean;
  unknownFlagElement?: React.ReactNode;
  onlyCountries?: HeroTelInputCountry[];
  excludedCountries?: HeroTelInputCountry[];
  preferredCountries?: HeroTelInputCountry[];
  langOfCountryName?: Intl.LocalesArgument;
  disableDropdown?: boolean;
  continents?: HeroTelInputContinent[];
  onSelectCountry: (isoCode: HeroTelInputCountry) => void;
  classNames?: FlagAutocompleteClassNames;
  searchAriaLabel?: string;
  searchPlaceholder?: string;
};

export const FlagAutocomplete = (props: FlagAutocompleteProps) => {
  const {
    isoCode: initialIsoCode,
    onSelectCountry,
    excludedCountries = [],
    onlyCountries = [],
    disableDropdown,
    langOfCountryName = DEFAULT_LANG,
    continents = [],
    preferredCountries = [],
    forceCallingCode,
    unknownFlagElement,
    classNames = {},
    searchAriaLabel = 'Search countries',
    searchPlaceholder = 'Search countries…',
    activedCountryInTop = true,
  } = props;

  const { trigger, popover, menuItem, textField, searchInput, listBox } =
    classNames;

  const displayNames = useMemo(() => {
    return getDisplayNames(langOfCountryName);
  }, [langOfCountryName]);

  let mergePreferredCountries = preferredCountries;

  if (activedCountryInTop) {
    mergePreferredCountries = Array.from(
      new Set([
        ...(initialIsoCode ? [initialIsoCode] : []),
        ...preferredCountries,
      ])
    );
  }

  const countriesFiltered = filterCountries(ISO_CODES, displayNames, {
    onlyCountries,
    excludedCountries,
    continents,
    preferredCountries: mergePreferredCountries,
  });

  const countriesFilteredList = countriesFiltered.map((isoCode) => {
    return {
      id: isoCode,
      isoCode: isoCode,
      name: displayNames.of(isoCode) || '',
    };
  });

  const { contains } = useFilter({ sensitivity: 'base' });

  // Country names come from `Intl.DisplayNames`, whose output can differ between
  // the Node.js and browser ICU data (e.g. "Falkland Islands" vs
  // "Falkland Islands (Islas Malvinas)"). Render the interactive list only after
  // hydration so the hidden native select and list options stay consistent.
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (disableDropdown || !isMounted) {
    return (
      <FlagButton
        isoCode={initialIsoCode}
        forceCallingCode={forceCallingCode}
        langOfCountryName={langOfCountryName}
        disableDropdown={disableDropdown}
        unknownFlagElement={unknownFlagElement}
        className={trigger}
      />
    );
  }

  const flagElement = (
    <Flag isoCode={initialIsoCode} unknownFlagElement={unknownFlagElement} />
  );

  return (
    <Autocomplete
      className="contents"
      value={initialIsoCode}
      onChange={(key) => {
        if (key != null) {
          onSelectCountry(key as HeroTelInputCountry);
        }
      }}
    >
      <Label className="sr-only">Select country</Label>
      <Autocomplete.Trigger
        className={cn(
          'min-w-10 shrink-0 rounded-none border-0 bg-transparent px-2 py-1 shadow-none hover:bg-transparent focus-visible:bg-transparent',
          trigger
        )}
        style={{ paddingInlineEnd: '1.25rem' }}
      >
        <Autocomplete.Value className="flex items-center gap-1 text-sm">
          {flagElement}
          {forceCallingCode && initialIsoCode ? (
            <span>+{COUNTRIES[initialIsoCode]?.[0]}</span>
          ) : null}
        </Autocomplete.Value>
        <Autocomplete.Indicator className="inset-e-1 size-3" />
      </Autocomplete.Trigger>
      <Autocomplete.Popover
        placement="bottom start"
        containerPadding={12}
        className={cn('rounded-xl', popover)}
        style={{ width: 'min(360px, calc(100vw - 1.5rem))', maxWidth: 'none' }}
      >
        <Autocomplete.Filter filter={contains}>
          <SearchField
            autoFocus
            aria-label={searchAriaLabel}
            variant="secondary"
            className={cn('shrink-0 px-3 py-1', textField)}
          >
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input
                enterKeyHint="search"
                autoCapitalize="none"
                autoCorrect="off"
                placeholder={searchPlaceholder}
                className={searchInput}
              />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <ListBox
            aria-label="Country list"
            className={cn('mt-1 max-h-[50dvh] overflow-y-auto', listBox)}
            renderEmptyState={() => (
              <div className="text-muted px-3 py-8 text-center text-sm sm:py-6">
                No countries found
              </div>
            )}
          >
            {countriesFilteredList.map((itemProps) => {
              const callingCode = COUNTRIES[itemProps.isoCode]?.[0];
              return (
                <ListBox.Item
                  key={itemProps.id}
                  id={itemProps.id}
                  textValue={`${itemProps.name} ${itemProps.isoCode} +${callingCode ?? ''}`}
                  className={cn(
                    'min-h-11 rounded-md sm:min-h-9',
                    'data-[focused=true]:bg-accent data-[focused=true]:text-accent-foreground',
                    'data-[selected=true]:bg-accent/20',
                    menuItem
                  )}
                >
                  <Flag
                    isoCode={itemProps.isoCode}
                    unknownFlagElement={unknownFlagElement}
                  />
                  <span className="min-w-0 flex-1 truncate">
                    {itemProps.name}
                  </span>
                  <span className="shrink-0 text-end text-sm">
                    +{callingCode}
                  </span>
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              );
            })}
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
  );
};
