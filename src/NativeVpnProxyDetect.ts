import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  detectVPN(): Promise<boolean>;
  detectProxy(): Promise<boolean>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('VpnProxyDetect');
