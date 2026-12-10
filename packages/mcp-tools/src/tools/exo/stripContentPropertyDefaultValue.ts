import type { ComponentTypeContentProperty } from 'contentful-management';

export function stripContentPropertyDefaultValue(
  property: ComponentTypeContentProperty,
): ComponentTypeContentProperty {
  const result: ComponentTypeContentProperty & { defaultValue?: unknown } = {
    ...property,
  };
  delete result.defaultValue;
  return result;
}
