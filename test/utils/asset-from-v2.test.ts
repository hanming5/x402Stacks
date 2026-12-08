import { assetFromV2 } from '../../src/utils';

describe('assetFromV2', () => {
  it.each(['sBTC', 'SBTC', 'sbtc'])('maps the %s symbol to sBTC', (asset) => {
    expect(assetFromV2(asset)).toEqual({ tokenType: 'sBTC' });
  });

  it.each(['USDCx', 'USDCX', 'usdcx'])('maps the %s symbol to USDCx', (asset) => {
    expect(assetFromV2(asset)).toEqual({ tokenType: 'USDCx' });
  });

  it.each(['STX', 'stx'])('maps the %s symbol to STX', (asset) => {
    expect(assetFromV2(asset)).toEqual({ tokenType: 'STX' });
  });

  it('keeps contract identifiers as they are', () => {
    expect(assetFromV2('SM3VDXK3WZZSA84XXFKAFAF15NNZX32CTSG82JFQ4.sbtc-token')).toEqual({
      tokenType: 'sBTC',
      tokenContract: { address: 'SM3VDXK3WZZSA84XXFKAFAF15NNZX32CTSG82JFQ4', name: 'sbtc-token' },
    });
  });
});
